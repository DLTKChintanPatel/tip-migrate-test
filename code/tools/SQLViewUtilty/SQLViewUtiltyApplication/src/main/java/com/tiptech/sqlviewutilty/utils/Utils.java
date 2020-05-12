package com.tiptech.sqlviewutilty.utils;

import com.tiptech.sqlviewutilty.entities.Settings;

import javax.swing.*;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.nio.file.Files;
import java.nio.file.Paths;

public class Utils {
    public static void saveDirectory(String directory) {
        try {
            String sqlViewUtiltyFolderPath = getAppdataDirectory();
            File sqlViewUtiltyFolder = new File(sqlViewUtiltyFolderPath);

            if (!sqlViewUtiltyFolder.exists()) {
                boolean created = sqlViewUtiltyFolder.mkdir();
                if (!created) {
                    Log.appendLog("Couldn't create appdata");
                }
            }

            String os = Settings.os;
            String directoryFilePath;
            if (os.toLowerCase().contains("linux")) {
                directoryFilePath = sqlViewUtiltyFolderPath + "/directory.inf";
            } else {
                directoryFilePath = sqlViewUtiltyFolderPath + "\\directory.inf";
            }

            BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(new File(directoryFilePath)));
            Settings.directory = directory;
            bufferedWriter.write(directory);
            bufferedWriter.close();
        } catch (Exception e) {
            Log.appendLog("File Saving Error : " + e.getMessage());
        }
    }

    public static String getDirectory() {
        try {
            String sqlViewUtiltyFolderPath = getAppdataDirectory();
            File sqlViewUtiltyFolder = new File(sqlViewUtiltyFolderPath);

            if (!sqlViewUtiltyFolder.exists()) {
                return "";
            }

            String os = Settings.os;
            String directoryFilePath;

            if (os.toLowerCase().contains("linux")) {
                directoryFilePath = sqlViewUtiltyFolderPath + "/directory.inf";
            } else {
                directoryFilePath = sqlViewUtiltyFolderPath + "\\directory.inf";
            }

            return new String(Files.readAllBytes(Paths.get(directoryFilePath)));
        } catch (Exception e) {
            return "";
        }
    }

    public static String selectDirectory(String filePath) {
        JFileChooser fileChooser = new JFileChooser(filePath);
        fileChooser.setFileSelectionMode(JFileChooser.DIRECTORIES_ONLY);
        fileChooser.setAcceptAllFileFilterUsed(false);

        if (fileChooser.showOpenDialog(null) == JFileChooser.APPROVE_OPTION) {
            return fileChooser.getSelectedFile().toString();
        } else {
            return "";
        }
    }

    public static String getAppdataDirectory() {
        String os = Settings.os;
        String sqlViewUtiltyFolderPath;
        sqlViewUtiltyFolderPath = System.getProperty("user.dir") + File.separator + "sqlviewutilty";

        return sqlViewUtiltyFolderPath;
    }

    public static String convertElapsedTimeToString(long startTime, long endTime) {
        long duration = (endTime - startTime);
        long hours = duration / 3600000;
        duration = duration % 3600000;
        long minutes = duration / 60000;
        duration = duration % 60000;
        long seconds = duration / 1000;
        long milliSeconds = duration % 1000;
        String logMsg = "Elapsed Time:";

        if (hours > 0) {
            logMsg = logMsg.concat(" " + String.valueOf(seconds) + "h");
        }

        if (minutes > 0) {
            logMsg = logMsg.concat(" " + String.valueOf(minutes) + "m");
        }

        logMsg = logMsg.concat(" " + String.valueOf(seconds) + "." + String.valueOf(milliSeconds) + "s");

        return logMsg;
    }
}
