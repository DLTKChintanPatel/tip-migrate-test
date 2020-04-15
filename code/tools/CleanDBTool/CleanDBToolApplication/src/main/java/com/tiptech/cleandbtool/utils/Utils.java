// LINT_TAG CCFF8CDDF486A43B88CAEE6FCFD9E70C09105EFD6154ACEE96BC9E3956D542E2
package com.tiptech.cleandbtool.utils;

import com.tiptech.cleandbtool.entities.enums.Settings;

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
          //  System.out.println(cleanDbFolderPath);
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
          //  System.out.println(cleanDbFolderPath);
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

    public static int compareVersion(String databaseVersion, String tipQaversion) {


        String dbVersion[] = databaseVersion.split("\\.");
        String tipVersion[] = tipQaversion.split("\\.");
        int minLength = Math.min(dbVersion.length, tipVersion.length);
        for(int i = 0; i<minLength; i++) {
            int aa = Integer.parseInt(dbVersion[i]);
            int bb = Integer.parseInt(tipVersion[i]);
            if( aa < bb) {
                return -1;
            } else if(aa > bb) {
                return  1;
            }
        }
        if(dbVersion.length < tipVersion.length) {
            return -1;
        } else if(dbVersion.length > tipVersion.length ) {
            return 1;
        }
        return  0;
    }

    public static String getAppdataDirectory () {
      //  System.out.println(System.getProperty("user.home"));
        String os = Settings.os;
        String cleanDbFolderPath;
        if(os.toLowerCase().contains("windows")) {
            cleanDbFolderPath = System.getProperty("user.dir") + "\\cleandbtool";
        } else {
            cleanDbFolderPath = System.getProperty("user.dir") + "/cleandbtool";
        }
        return cleanDbFolderPath;
    }
}
