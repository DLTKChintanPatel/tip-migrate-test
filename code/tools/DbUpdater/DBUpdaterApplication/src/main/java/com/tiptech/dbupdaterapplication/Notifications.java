package com.tiptech.dbupdaterapplication;

import javax.swing.*;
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
            Log.appendLog(notification);
        }
    }
}
