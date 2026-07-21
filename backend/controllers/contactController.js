const Contact = require("../models/Contact");

// Add Contact
const addContact = async (req, res) => {
  try {
    const { name, relation, phone } = req.body;

    if (!name || !relation || !phone) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const contact = await Contact.create({
      user: req.user._id,
      name,
      relation,
      phone,
    });

    res.status(201).json({
      message: "Contact added successfully",
      contact,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Contacts
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({
      user: req.user._id,
    });

    res.status(200).json(contacts);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Update Contact
const updateContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    if (contact.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    contact.name = req.body.name || contact.name;
    contact.relation = req.body.relation || contact.relation;
    contact.phone = req.body.phone || contact.phone;

    const updatedContact = await contact.save();

    res.status(200).json({
      message: "Contact updated successfully",
      contact: updatedContact,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Contact
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    if (contact.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await contact.deleteOne();

    res.status(200).json({
      message: "Contact deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getContactCount = async (req, res) => {
  try {
    const count = await Contact.countDocuments({
      user: req.user._id,
    });

    res.json({
      totalContacts: count,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
module.exports = {
  addContact,
  getContacts,
  updateContact,
  deleteContact,
  getContactCount,
};