package com.tiptech.dbupdaterapplication;

import javax.swing.JFileChooser;
import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileOutputStream;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Enumeration;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;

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
        if(dbVersion.length < tipVersion.length) return -1;
        else if(dbVersion.length > tipVersion.length ) return 1;
        return  0;
    }

    public static String getAppdataDirectory () {
      //  System.out.println(System.getProperty("user.home"));
        String os = Settings.os;
        String dbUpdaterFolderPath;
        if(os.toLowerCase().contains("windows")) {
            dbUpdaterFolderPath = System.getProperty("user.dir") + "\\dbupdater";
        } else {
            dbUpdaterFolderPath = System.getProperty("user.dir") + "/dbupdater";
        }
        return dbUpdaterFolderPath;
    }

    public static Boolean extractWarFile(String tipQAWarLocation, String destDir) throws IOException {
        try {
            JarFile jarfile = new JarFile(new File( tipQAWarLocation));
            Enumeration<JarEntry> enu = jarfile.entries();
            destDir = System.getProperty("user.dir") + File.separator + Settings.defaultTipQAWarExtractedFolder;
            File parent = new File(System.getProperty("user.dir"));
            parent.setWritable(true);
            while (enu.hasMoreElements()) {
                JarEntry jarEntry = enu.nextElement();

                System.out.println(jarEntry.getName());

                File newFile = new File(destDir, jarEntry.getName());
                if (!newFile.exists()) {
                    newFile.getParentFile().mkdirs();
                    newFile = new java.io.File(destDir, jarEntry.getName());
                }
                if (jarEntry.isDirectory()) {
                    continue;
                }
                InputStream in = new BufferedInputStream(jarfile.getInputStream(jarEntry));
                OutputStream out = new BufferedOutputStream(new FileOutputStream(newFile));
                byte[] buffer = new byte[2048];
                while (true) {
                    int nBytes = in.read(buffer);
                    if (nBytes <= 0) {
                        break;
                    }
                    out.write(buffer, 0, nBytes);
                }
                out.flush();
                out.close();
                in.close();
            }
        } catch (Exception ex) {
            return false;
        }
        return true;
    }
}
