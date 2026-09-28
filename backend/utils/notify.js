const Notification = require("../models/Notification");

/**
 * Create a notification, unless the actor is notifying themselves.
 * Never throws — notifications are best-effort.
 */
const notify = async ({ recipient, sender, type, post = undefined }) => {
  try {
    if (!recipient || !sender || recipient.toString() === sender.toString()) return;
    await Notification.create({ recipient, sender, type, post });
  } catch {
    // notifications must never break the main request
  }
};

module.exports = notify;
