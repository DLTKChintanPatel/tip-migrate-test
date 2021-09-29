// LINT_TAG D4B06021D6C9813D9392796D0C93E94A5B06924377E1EEAF13955BD18E1F0F08
package com.tiptech.dbupdaterapplication;

import com.tiptech.dbupdaterapplication.utils.Enums;

import javax.swing.JOptionPane;
import java.util.ArrayList;
import java.util.List;

public class Notifications {
    private static List<String> notifications = new ArrayList<>();

    public static void addNotification(String notification) {
        notifications.add(notification);
    }

    public static void clearNotifications() {
        notifications.clear();
    }

    public static void showNotification() {
        for(String notification : notifications) {
            JOptionPane.showMessageDialog(null,
                    notification,
                    "Warning",
                    JOptionPane.WARNING_MESSAGE);
            Log.appendLog(notification + "\n", Enums.TEXT_STYLE.BOLD_UNDERLINE);
        }
    }
}
