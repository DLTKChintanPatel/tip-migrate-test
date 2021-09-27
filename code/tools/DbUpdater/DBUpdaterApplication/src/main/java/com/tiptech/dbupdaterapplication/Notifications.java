// LINT_TAG 1F49E5F89DA512C36001F5F258F5BDA157D5E87D4BBEDC4F17D960292703D43D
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
            Log.appendLog(notification + "\n", Enums.TEXT_STYLE.BOLD_ITALIC_UNDERLINE);
        }
    }
}
