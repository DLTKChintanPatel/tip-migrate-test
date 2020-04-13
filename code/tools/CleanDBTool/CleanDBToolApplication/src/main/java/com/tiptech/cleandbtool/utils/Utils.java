// LINT_TAG B247EC0BDD92FE250C300D70C626240E0BBF8AF1B066A1633A919686956F274E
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
            String dbUpdaterFolderPath = getAppdataDirectory();
            File dbUpdaterFolder = new File(dbUpdaterFolderPath);
          //  System.out.println(dbUpdaterFolderPath);
            if(!dbUpdaterFolder.exists()) {
                boolean created = dbUpdaterFolder.mkdir();
                if(!created) {
                    System.out.println("Couldn't Create appdata");
                }
            }
            String os = Settings.os;
            String directoryFilePath;
            if(os.toLowerCase().contains("linux")) {
                directoryFilePath = dbUpdaterFolderPath+"/directory.inf";
            } else {
                 directoryFilePath = dbUpdaterFolderPath+"\\directory.inf";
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

            String dbUpdaterFolderPath = getAppdataDirectory();
            File dbUpdaterFolder = new File(dbUpdaterFolderPath);
          //  System.out.println(dbUpdaterFolderPath);
            if(!dbUpdaterFolder.exists()) {
                return "";
            }
            String os = Settings.os;
            String directoryFilePath;
            if(os.toLowerCase().contains("linux")) {
                directoryFilePath = dbUpdaterFolderPath+"/directory.inf";
            } else {
                directoryFilePath = dbUpdaterFolderPath+"\\directory.inf";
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
        String dbUpdaterFolderPath;
        if(os.toLowerCase().contains("windows")) {
            dbUpdaterFolderPath = System.getProperty("user.dir") + "\\cleandbtool";
        } else {
            dbUpdaterFolderPath = System.getProperty("user.dir") + "/cleandbtool";
        }
        return dbUpdaterFolderPath;
    }
}
