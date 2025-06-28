// LINT_TAG FC366DA5EDC316208299D122047369A00E1C28E1D854A08DE08B8E6616942AD4
package com.tiptech.dbupdaterapplication;

import org.apache.commons.io.IOUtils;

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
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Enumeration;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.stream.Collector;
import java.util.stream.Collectors;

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
        String dbVersion[] = getVersionNumbersWithoutZero(databaseVersion);
        String tipVersion[] = getVersionNumbersWithoutZero(tipQaversion);
        int minLength = Math.min(dbVersion.length, tipVersion.length);
        int result = 0;

        for(int i = 0; i<minLength; i++) {
            int db = Integer.parseInt(dbVersion[i]);
            int tip = Integer.parseInt(tipVersion[i]);

            if( db < tip) {
                result = -1;
                break;
            } else if(db > tip) {
                result = 1;
                break;
            }
        }

        if(result == 0) {
            if(dbVersion.length < tipVersion.length) {
                result = -1;
            } else if(dbVersion.length > tipVersion.length ) {
                result = 1;
            }
        }
        return  result;
    }

    private static String[] getVersionNumbersWithoutZero(String version) {
        String splittedVersionNums[] = version.split("\\.");
        return Arrays.stream(splittedVersionNums).filter((v) -> Integer.parseInt(v) != 0).toArray(elem -> new String[elem]);
    }

    public static String getAppdataDirectory () {
        //  System.out.println(System.getProperty("user.home"));
        String os = Settings.os;
        String dbUpdaterFolderPath;
        dbUpdaterFolderPath = Settings.currentDirectory + File.separator + "dbupdater";
        return dbUpdaterFolderPath;
    }

    public static Boolean extractWarFile(String tipQAWarLocation, String destDir) throws IOException {
        try {
            JarFile jarfile = new JarFile(new File( tipQAWarLocation));
            Enumeration<JarEntry> enu = jarfile.entries();
            File parent = new File(Settings.currentDirectory);
            parent.setWritable(true);
            while (enu.hasMoreElements()) {
                JarEntry jarEntry = enu.nextElement();

                System.out.println(jarEntry.getName());

                File newFile = new File(destDir, jarEntry.getName());
                if (!newFile.exists()) {
                    newFile.getParentFile().mkdirs();
                    newFile = new File(destDir, jarEntry.getName());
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

    public static String copyHbmToDomainXmlFiles () throws Exception{
        String folderPath =  Settings.directory+ "\\WEB-INF\\lib";
        if(Settings.os.contains("linux")) {
            folderPath = folderPath.replaceAll("\\\\","/");
        }
        File libFolder = new File(folderPath);
        if(!libFolder.exists()) {
            throw new Exception("Directory Not Found: " + folderPath);
        }
        File [] listOfFiles = libFolder.listFiles();
        if(listOfFiles == null) {
            throw new Exception("No Files in Directory");
        }

        String xmlFolderPath = null;
        final String domainPath = "com/tiptech/tipqadatamodel/domain";

        Log.appendLog("Reading hibernate files. It will take few minutes.\n");

        //Log.appendLog("Finding domain jar.\n");
        MainMenu.progressBar.setString("Finding domain jar");
        for(File file : listOfFiles) {
            if(file.getName().toLowerCase().contains("tipqadatamodel")) {
                Log.appendLog("Domain jar is found. \n");
                Log.appendLog("Processing Domain jar. \n");
                xmlFolderPath = Settings.currentDirectory + File.separator + "domainXmlFiles";
                File xmlFolder = new File(xmlFolderPath);
                if(!xmlFolder.exists()) {
                    throw new Exception("Directory Not Found: " + xmlFolder);
                }
                final JarFile jar = new JarFile(file);
                final Enumeration<JarEntry> entries = jar.entries();
                // Log.appendLog("Reading and copying hibernate files... \n");
                MainMenu.progressBar.setString("Copying hibernate files");
                while(entries.hasMoreElements()) {
                    JarEntry entry = entries.nextElement();
                    final String name = entry.getName();
                    final String pathName = name.replaceAll("/", "\\\\");
                    final String fileName = pathName.substring(pathName.lastIndexOf("\\")+1);
                    String xmlFilePath = xmlFolderPath + File.separator + fileName;
                    if(Settings.os.contains("linux")) {
                        xmlFilePath = xmlFilePath.replaceAll("\\\\","/");
                    }
                    if ((name.startsWith(domainPath + "/")) && (name.endsWith("xml"))) { //filter according to the path
                        System.out.println(name);
                        try(InputStream inputStream = jar.getInputStream(entry)) {
                            String fileContent = new String(IOUtils.toByteArray(inputStream), StandardCharsets.UTF_8);
                            fileContent = fileContent.replaceFirst("<!DOCTYPE[^>]*>", "");
                            PrintWriter printWriter = new PrintWriter(xmlFilePath);
                            printWriter.print(fileContent);
                            printWriter.close();
                        } catch (IOException ex) {
                            System.out.println(ex.getMessage());
                            Log.appendLog("Error : "+ ex.getMessage());
                            throw new Exception(Settings.os.contains("linux") ? Settings.ErrorMessage.PERMISSION_ERROR_LINUX.getValue() :
                                    Settings.ErrorMessage.PERMISSION_ERROR_WINDOWS.getValue() );

                        } catch (Exception ex) {
                            Log.appendLog("Error : "+ ex.getMessage());
                        }
                    }
                }
                jar.close();
                break;
            }
        }
        return xmlFolderPath;
    }
}
