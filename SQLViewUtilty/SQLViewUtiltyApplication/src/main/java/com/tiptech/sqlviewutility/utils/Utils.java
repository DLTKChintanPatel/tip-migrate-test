package com.tiptech.sqlviewutility.utils;

import com.tiptech.sqlviewutility.entities.Settings;

import java.io.File;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.Paths;

public class Utils {
    public static void saveAppdata(String targetFile, String info) {
        try {
            String sqlViewFolderPath = getAppdataDirectory();
            File sqlViewFolder = new File(sqlViewFolderPath);

            if(!sqlViewFolder.exists()) {
                boolean created = sqlViewFolder.mkdir();
                if(!created) {
                    Log.appendLog("Couldn't Create appdata");
                }
            }

            String targetPath = sqlViewFolderPath + File.separator + targetFile + ".inf";

            try (PrintWriter out = new PrintWriter(targetPath)) {
                out.println(info);
            }
        } catch (Exception e) {
            Log.appendLog("File Saving Error : " + e.getMessage());
        }
    }

    public static String getAppdata(String targetFile) {
        try {
            String sqlViewUtilityFolderPath = getAppdataDirectory();
            File sqlViewUtilityFolder = new File(sqlViewUtilityFolderPath);

            if (!sqlViewUtilityFolder.exists()) {
                return "";
            }

            String directoryFilePath = sqlViewUtilityFolderPath + File.separator + targetFile + ".inf";

            String response = new String(Files.readAllBytes(Paths.get(directoryFilePath)));
            return response.substring(0, response.length() - (Settings.os.toLowerCase().contains("linux") ? 1 : 2));
        } catch (Exception e) {
            return "";
        }
    }

    public static String getAppdataDirectory () {
        String cleanDbFolderPath;
        cleanDbFolderPath = System.getProperty("user.dir") + File.separator + "sqlviewutility";
        return cleanDbFolderPath;
    }

    public static String getViewDataDirectory () {
        String viewDataFolderPath;
        viewDataFolderPath = System.getProperty("user.dir") + File.separator + "TipQAWeb";// + File.separator + "interface_setup";
        File viewDataFolder = new File(viewDataFolderPath);
        return viewDataFolderPath;
    }
}
