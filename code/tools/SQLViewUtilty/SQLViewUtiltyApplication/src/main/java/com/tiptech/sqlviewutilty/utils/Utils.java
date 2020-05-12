package com.tiptech.sqlviewutilty.utils;

import com.tiptech.sqlviewutilty.entities.Settings;

import javax.swing.*;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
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

            String os = Settings.os;
            String targetPath;
            if(os.toLowerCase().contains("linux")) {
                targetPath = sqlViewFolderPath + "/" + targetFile + ".inf";
            } else {
                targetPath = sqlViewFolderPath + "\\" + targetFile + ".inf";
            }

            try (PrintWriter out = new PrintWriter(targetPath)) {
                out.println(info);
            }
        } catch (Exception e) {
            Log.appendLog("File Saving Error : " + e.getMessage());
        }
    }

    public static String getAppdata(String targetFile) {
        try {
            String sqlViewUtiltyFolderPath = getAppdataDirectory();
            File sqlViewUtiltyFolder = new File(sqlViewUtiltyFolderPath);

            if (!sqlViewUtiltyFolder.exists()) {
                return "";
            }

            String os = Settings.os;
            String directoryFilePath;

            if(os.toLowerCase().contains("linux")) {
                directoryFilePath = sqlViewUtiltyFolderPath + "/" + targetFile + ".inf";
            } else {
                directoryFilePath = sqlViewUtiltyFolderPath + "\\" + targetFile + ".inf";
            }

            String response = new String(Files.readAllBytes(Paths.get(directoryFilePath)));
            return response.substring(0, response.length() - 2);
        } catch (Exception e) {
            return "";
        }
    }

    public static String getAppdataDirectory () {
        String cleanDbFolderPath;
        cleanDbFolderPath = System.getProperty("user.dir") + File.separator + "sqlviewutilty";
        return cleanDbFolderPath;
    }
}
