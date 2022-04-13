package com.tiptech.cleandbtool.utils;

import com.tiptech.cleandbtool.entities.Settings;

import javax.swing.*;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.nio.file.Files;
import java.nio.file.Paths;

public class Utils {
    public static void saveDirectory(String directory) {
        try {
            String cleanDbFolderPath = getAppdataDirectory();
            File cleanDbFolder = new File(cleanDbFolderPath);

            if(!cleanDbFolder.exists()) {
                boolean created = cleanDbFolder.mkdir();
                if(!created) {
                    System.out.println("Couldn't Create appdata");
                }
            }

            String os = Settings.os;
            String directoryFilePath;
            if(os.toLowerCase().contains("linux")) {
                directoryFilePath = cleanDbFolderPath+"/directory.inf";
            } else {
                 directoryFilePath = cleanDbFolderPath+"\\directory.inf";
            }

            BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(new File(directoryFilePath)));
            Settings.directory = directory;
            bufferedWriter.write(directory);
            bufferedWriter.close();
        } catch (Exception e) {
            System.out.println("File Saving Error : " + e.getMessage());
        }
    }

    public static String getDirectory() {
        try {
            String cleanDbFolderPath = getAppdataDirectory();
            File cleanDbFolder = new File(cleanDbFolderPath);

            if(!cleanDbFolder.exists()) {
                return "";
            }

            String os = Settings.os;
            String directoryFilePath;

            if(os.toLowerCase().contains("linux")) {
                directoryFilePath = cleanDbFolderPath+"/directory.inf";
            } else {
                directoryFilePath = cleanDbFolderPath+"\\directory.inf";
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
            return  fileChooser.getSelectedFile().toString();
        } else {
            return "";
        }
    }

    public static String getAppdataDirectory () {
        String os = Settings.os;
        String cleanDbFolderPath;
        cleanDbFolderPath = System.getProperty("user.dir") + File.separator + "cleandbtool";

        return cleanDbFolderPath;
    }

    public static String convertElapsedTimeToString(long startTime, long endTime){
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

    // Method to get extension of a file
    public static String getExtensionOfFile(String fileName) {
        String extension = "";

        int i = fileName.lastIndexOf('.');
        //if the name is not empty
        if (i > 0 && i < fileName.length() - 1) {
            return fileName.substring(i + 1).toLowerCase();
        }
        return extension;
    }
}
