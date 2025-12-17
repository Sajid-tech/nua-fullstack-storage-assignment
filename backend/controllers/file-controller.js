const File = require('../models/File');
const User = require('../models/User');
const crypto = require('crypto');
const { cloudinary } = require('../config/cloudinary');
const { createLog } = require('./log-controller');


const uploadFilesController = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ success: false, error: 'No files uploaded' });
        }

        const filesData = req.files.map(file => ({
            filename: file.filename,
            originalName: file.originalname,
            url: file.path,
            publicId: file.filename, 
            size: file.size,
            mimetype: file.mimetype,
            owner: req.user.id
        }));

        const files = await File.insertMany(filesData);

       
        for (const file of files) {
            await createLog({
                user: req.user.id,
                action: 'UPLOAD',
                file: file._id,
                details: `Uploaded ${file.originalName}`,
                ipAddress: req.ip,
                userAgent: req.get('user-agent')
            });
        }

        res.status(201).json({
            success: true,
            data: files,
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};


const getFilesController = async (req, res) => {
    try {
       
        const files = await File.find({
            $or: [
                { owner: req.user.id },
                {
                    sharedWith: {
                        $elemMatch: {
                            user: req.user.id,
                            $or: [
                                { expiresAt: { $exists: false } },
                                { expiresAt: null },
                                { expiresAt: { $gt: new Date() } }
                            ]
                        }
                    }
                }
            ]
        }).populate('owner', 'username email').sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: files,
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};


const shareFileConfigController = async (req, res) => {
    try {
        const { email, expiresAt } = req.body;
        const file = await File.findById(req.params.id);

        if (!file) {
            return res.status(404).json({ success: false, error: 'File not found' });
        }

        if (file.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized to share this file' });
        }

        const userToShare = await User.findOne({ email });
        if (!userToShare) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }


        const existingShareIndex = file.sharedWith.findIndex(
            share => share.user && share.user.toString() === userToShare._id.toString()
        );

        if (existingShareIndex > -1) {
        
            file.sharedWith[existingShareIndex].expiresAt = expiresAt || null;
        } else {
           
            file.sharedWith.push({
                user: userToShare._id,
                expiresAt: expiresAt || null
            });
        }

        await file.save();

        await createLog({
            user: req.user.id,
            action: 'SHARE',
            file: file._id,
            details: `Shared with ${email} (Expires: ${expiresAt ? new Date(expiresAt).toLocaleString() : 'Never'})`,
            ipAddress: req.ip,
            userAgent: req.get('user-agent')
        });
        res.status(200).json({ success: true, data: file });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

const createLinkController = async (req, res) => {
    try {
        const { expiresInHours, expiresAt: inputExpiresAt } = req.body; // e.g. 24 or explicit date
        const file = await File.findById(req.params.id);

        if (!file) {
            return res.status(404).json({ success: false, error: 'File not found' });
        }

        if (file.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        const token = crypto.randomBytes(20).toString('hex');

        let expiresAt;
        if (inputExpiresAt) {
            expiresAt = new Date(inputExpiresAt);
        } else {
            expiresAt = new Date(Date.now() + (expiresInHours || 24) * 60 * 60 * 1000);
        }

        file.links.push({ token, expiresAt });
        await file.save();

        await createLog({
            user: req.user.id,
            action: 'SHARE',
            file: file._id,
            details: `Generated link (Expires: ${expiresAt.toLocaleString()})`,
            ipAddress: req.ip,
            userAgent: req.get('user-agent')
        });



        // may be i will use in frontend 
        const linkUrl = `${req.protocol}://${req.get('host')}/api/files/shared/${token}`;
     
        res.status(200).json({ success: true, token, expiresAt });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};


const accessLinkController = async (req, res) => {
    try {
        const { token } = req.params;

 
        const file = await File.findOne({
            "links.token": token,
            "links.expiresAt": { $gt: Date.now() }
        });

        if (!file) {
            return res.status(404).json({ success: false, error: 'Link invalid or expired' });
        }

  

        await createLog({
            user: req.user.id,
            action: 'ACCESS',
            file: file._id,
            details: `Accessed via link`,
            ipAddress: req.ip,
            userAgent: req.get('user-agent')
        });

        res.status(200).json({ success: true, data: file });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};


const deleteFileController = async (req, res) => {
    try {
        const file = await File.findById(req.params.id);

        if (!file) {
            return res.status(404).json({ success: false, error: 'File not found' });
        }

       
        if (file.owner.toString() !== req.user.id) {
            return res.status(403).json({ success: false, error: 'Not authorized to delete this file' });
        }

       
        if (file.publicId) {
          
            await cloudinary.uploader.destroy(file.publicId);
        }

       
        await file.deleteOne();

        await createLog({
            user: req.user.id,
            action: 'DELETE',
            file: file._id,
            details: `Deleted ${file.originalName}`,
            ipAddress: req.ip,
            userAgent: req.get('user-agent')
        });

        res.status(200).json({ success: true, message: "File deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Something went wrong! Please try again" });
    }
};

module.exports = {
    uploadFilesController,
    getFilesController,
    shareFileConfigController,
    createLinkController,
    accessLinkController,
    deleteFileController
};
