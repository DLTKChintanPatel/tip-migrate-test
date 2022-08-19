package com.tiptech.cleandbtool.utils;

import com.tiptech.cleandbtool.entities.Settings;

import javax.swing.*;
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class Utils {
    private static String getDirectoryFilePath(String cleanDbFolderPath, String infFile) {
        String directoryFilePath;
        String os = Settings.os;
        if(os.toLowerCase().contains("linux")) {
            directoryFilePath = cleanDbFolderPath + "/" + infFile;
        } else {
            directoryFilePath = cleanDbFolderPath + "\\" + infFile;
        }
        return directoryFilePath;
    }

    public static boolean saveDirectory(String directory, String infFile) {
        boolean success = false;
        try {
            String cleanDbFolderPath = getAppdataDirectory();
            File cleanDbFolder = new File(cleanDbFolderPath);

            if(!cleanDbFolder.exists()) {
                boolean created = cleanDbFolder.mkdir();
                if(!created) {
                    System.out.println("Couldn't Create appdata");
                }
            }
            String directoryFilePath = getDirectoryFilePath(cleanDbFolderPath, infFile);

            BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(new File(directoryFilePath)));
            bufferedWriter.write(directory);
            bufferedWriter.close();
            success = true;
        } catch (Exception e) {
            System.out.println("File Saving Error : " + e.getMessage());
        }
        return success;
    }

    public static void saveDirectoryForPNCleanupTab(String directory) {
        boolean success = saveDirectory(directory, "directory.inf");
        if (success) {
            Settings.directory = directory;
        }
    }

    public static boolean saveDirectoryOfIniForDataConvTab(String directory) {
        boolean success = saveDirectory(directory, "directoryOfIniForDataConvTab.inf");
        if (success) {
            Settings.directoryOfIniForDataConvTab = directory;
        }
        return success;
    }

    public static String getDirectory(String infFile) {
        try {
            String cleanDbFolderPath = getAppdataDirectory();
            File cleanDbFolder = new File(cleanDbFolderPath);

            if(!cleanDbFolder.exists()) {
                return "";
            }
            String directoryFilePath = getDirectoryFilePath(cleanDbFolderPath, infFile);
            return new String(Files.readAllBytes(Paths.get(directoryFilePath)));
        } catch (Exception e) {
            return "";
        }
    }

    public static String getDirectoryForPNCleanupTab() {
        return getDirectory("directory.inf");
    }

    public static String getIniDirectoryForDataConvTab() {
        return getDirectory("directoryOfIniForDataConvTab.inf");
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

    //keeping this unused method so that if needed we can use it to save directory in the file system.
    public static boolean saveDirectoryOfCSVFilesForDataConvTab(String fileNameAsKey, String directory) {
        boolean success = false;
        try {
            String cleanDbFolderPath = getAppdataDirectory();
            File cleanDbFolder = new File(cleanDbFolderPath);

            if(!cleanDbFolder.exists()) {
                boolean created = cleanDbFolder.mkdir();
                if(!created) {
                    System.out.println("Couldn't Create appdata");
                }
            }
            String directoryFilePath = getDirectoryFilePath(cleanDbFolderPath, "directoryOfCSVFilesForDataConvTab.inf");
            File csvFile = new File(directoryFilePath);
            BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(csvFile, csvFile.exists()));
            String directoryWithFileNameAsKey = fileNameAsKey + "=" + directory;
            if (csvFile.exists()) {
                bufferedWriter.append(directoryWithFileNameAsKey + "\n");
            } else {
                bufferedWriter.write(directoryWithFileNameAsKey);
            }
            bufferedWriter.close();
            Settings.directoryOfCSVFilesForDataConvTab.add(directoryWithFileNameAsKey);
            success = true;
        } catch (Exception e) {
            System.out.println("File Saving Error : " + e.getMessage());
        }
        return success;
    }

    public static List<String> getDirectoryOfCSVFilesForDataConvTab() {
        List<String> response = null;
        try {
            String cleanDbFolderPath = getAppdataDirectory();
            File cleanDbFolder = new File(cleanDbFolderPath);

            if(!cleanDbFolder.exists()) {
                return null;
            }
            String directoryFilePath = getDirectoryFilePath(cleanDbFolderPath, "directoryOfCSVFilesForDataConvTab.inf");
            response = Files.readAllLines(Paths.get(directoryFilePath));
            Settings.directoryOfCSVFilesForDataConvTab = response;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return response;
    }

    public static boolean removeCSVFileFromTipDirectory(String fileToRemove) {
        boolean success = false;
        try {
            String cleanDbFolderPath = getAppdataDirectory();
            File cleanDbFolder = new File(cleanDbFolderPath);

            if(!cleanDbFolder.exists()) {
                boolean created = cleanDbFolder.mkdir();
                if(!created) {
                    System.out.println("Couldn't Create appdata");
                }
            }
            String directoryFilePath = getDirectoryFilePath(cleanDbFolderPath, "directoryOfCSVFilesForDataConvTab.inf");
            String tempDirectoryFilePath = getDirectoryFilePath(cleanDbFolderPath, "tempDirectoryForRemovingCSVFile.inf");
            File originalFile = new File(directoryFilePath);
            File tempFile = new File(tempDirectoryFilePath);

            BufferedReader bufferedReader = new BufferedReader(new FileReader(originalFile));
            BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(tempFile));
            String currentLine;
            while((currentLine = bufferedReader.readLine()) != null) {
                String trimmedLine = currentLine.trim();
                String[] splittedParts = trimmedLine.split("=");
                if(splittedParts[0].equals(fileToRemove)) {
                    continue;
                }
                bufferedWriter.write(currentLine + System.getProperty("line.separator"));
            }
            bufferedWriter.close();
            bufferedReader.close();
            originalFile.delete();
            tempFile.renameTo(originalFile);
            Settings.directoryOfCSVFilesForDataConvTab = Files.readAllLines(Paths.get(directoryFilePath));
            success = true;
        } catch (Exception e) {
            System.out.println("File Saving Error : " + e.getMessage());
        }
        return success;
    }

    public static String getCurrentTimeStamp() {
        SimpleDateFormat sfdate = new SimpleDateFormat("MM/dd/yyy hh:mm:ss a");
        Date date = new Date();
        System.out.println(sfdate.format(date));
        return sfdate.format(date);
    }

    public static boolean deleteAllCSVFileFromTipDirectory() {
        boolean success = false;
        try {
            String cleanDbFolderPath = getAppdataDirectory();
            File cleanDbFolder = new File(cleanDbFolderPath);
            if(!cleanDbFolder.exists()) {
                boolean created = cleanDbFolder.mkdir();
                if(!created) {
                    System.out.println("Couldn't Create appdata");
                }
            }
            String directoryFilePath = getDirectoryFilePath(cleanDbFolderPath, "directoryOfCSVFilesForDataConvTab.inf");
            File originalFile = new File(directoryFilePath);
            originalFile.delete();
            Settings.directoryOfCSVFilesForDataConvTab = new ArrayList<>();
            success = true;
        } catch (Exception e) {
            System.out.println("File Deleting Error : " + e.getMessage());
        }
        return success;
    }
}
