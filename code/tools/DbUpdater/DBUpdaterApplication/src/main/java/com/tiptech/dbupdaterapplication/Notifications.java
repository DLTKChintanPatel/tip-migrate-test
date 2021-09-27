// LINT_TAG 5C9F078201050145AA1E0AFF703FE137F67ABF1BB0D17CCE5A058E30B5F4F081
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
