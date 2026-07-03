// LINT_TAG C8D0E45AE4891024E0291636384898ECF2727F1032765251EF7D15D2409D2904
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectWriter;
import org.apache.commons.io.FilenameUtils;
import org.apache.commons.io.IOUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedOutputStream;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Stream;
import java.util.zip.GZIPInputStream;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

import static java.util.Objects.isNull;

/**
 *
 * @author prashant
 */
public final class FileUtils {

    final static Logger logger = LogManager.getLogger(FileUtils.class);

    public static String readFileToString(String filePath) {
        StringBuilder contentBuilder = new StringBuilder();

        try (Stream<String> stream = Files.lines( Paths.get(filePath), StandardCharsets.UTF_8)) {
            stream.forEach(s -> contentBuilder.append(s));
        }
        catch (IOException e) {
            logger.error(e.getMessage(), e);
        }
        return contentBuilder.toString();
    }

    public static Blob convertBytesToBlob(byte[] bytes) throws SQLException {
        Blob blob = null;
        if(bytes != null) {
            blob = new javax.sql.rowset.serial.SerialBlob(bytes);
        }
        return blob;
    }

    public static byte[] convertBlobToBytesAndFreeBlob(Blob blob) throws SQLException {
        byte[] bytes = null;
        if(blob != null) {
            long length = blob.length();
            bytes = blob.getBytes(1, (int) length);
            blob.free();
        }
        return bytes;
    }

    public static boolean doesDirectoryExist(String directory) {
        Path path = Paths.get(directory);
        //Looks for Symbolic links, and returns true for existing directories
        boolean dirExists = (Files.exists(path) && !Files.notExists(path));
        if(!dirExists) {
            //Addresses locked File/directories
            File lockedFile = new File(directory);
            dirExists = lockedFile.exists();
        }
        return dirExists;
    }

    public static boolean createDirectoryIfNotExists(String directory) {
        File directoryObj = new File(directory);
        return directoryObj.exists() || directoryObj.mkdirs();
    }

    public static String getFileExtensionFromFileName(String fileName) {
        String extension = "";
        if(fileName != null && fileName.contains(".")) {
            String[] subParts = fileName.split("\\.");
            extension = subParts[subParts.length - 1];
        }
        return extension;
    }

    public static String getFileNameInFileStorage(long atSn, long atRev, String fileName) {
        String extension = FileUtils.getFileExtensionFromFileName(fileName);
        return "" + atSn + "_" + atRev
                + (StringHelper.isNullorEmpty(extension)
                ? ""
                : ("." + extension));
    }

    public static String generateRelativePathForAttachment(String businessUnit, String tableName) {
        if("???".equals(businessUnit)) {
            businessUnit = "Default";
        }
        return businessUnit + File.separator + tableName;
    }

    public static void uploadFileToDirectory(String fileStoragePath, String relativePath, String fileName, byte[] file) throws Exception{
        if(doesDirectoryExist(fileStoragePath)) {
            String absolutePath = fileStoragePath + File.separator + relativePath;

            if(createDirectoryIfNotExists(absolutePath)) {
                OutputStream attachOutStream = null;
                try {
                    attachOutStream = new FileOutputStream(absolutePath + File.separator + fileName);
                    attachOutStream.write(file);
                    attachOutStream.close();
                } catch (FileNotFoundException fnfe) {
                    fnfe.printStackTrace();
                    if (attachOutStream != null) {
                        attachOutStream.close();
                    }
                    throw new Exception("Could not upload file: " + absolutePath + File.separator + fileName);
                }
            } else {
                throw new Exception("Could not write directory: " + absolutePath);
            }
        } else {
            throw new Exception("File Storage Path not found");
        }
    }

    public static boolean deleteFileFromDirectory(String fileStoragePath, String relativePath, String fileName) {
        File file = new File(fileStoragePath + File.separator + relativePath + File.separator + fileName);
        boolean isSuccess = true;
        if(file.exists()) {
            isSuccess = file.delete();
        }
        return isSuccess;
    }

    public static byte[] getAllBytesOfFile(String filePath) throws Exception {
        File file = new File(filePath);
        if(file.exists()) {
            return Files.readAllBytes(file.toPath());
        } else {
            throw new Exception("File not found");
        }
    }

    public static boolean deleteAttachmentFromFileStorage(String fileStoragePath, String businessUnit, String tableName, String fileNameInStorage) {
        return deleteFileFromDirectory(fileStoragePath, generateRelativePathForAttachment(businessUnit, tableName), fileNameInStorage);
    }

    public static boolean saveAttachmentToFile(String fileStoragePath, String businessUnit, String tableName, String fileNameInStorage, byte[] attachment) {
        String relativePathToSave = FileUtils.generateRelativePathForAttachment(businessUnit,
                tableName);
        boolean isSuccess = true;
        try {
            FileUtils.uploadFileToDirectory(fileStoragePath,
                    relativePathToSave,
                    fileNameInStorage,
                    attachment);
        } catch (Exception ex) {
            logger.error(ex);
            isSuccess = false;
        }
        return isSuccess;
    }

    public static boolean saveAttachmentToFileFromStream(String fileStoragePath, String businessUnit, String tableName, String fileNameInStorage, InputStream inputStream) {
        String relativePathToSave = FileUtils.generateRelativePathForAttachment(businessUnit, tableName);
        boolean isSuccess = true;
        try {
            if (doesDirectoryExist(fileStoragePath)) {
                String absolutePath = fileStoragePath + File.separator + relativePathToSave;
                if (createDirectoryIfNotExists(absolutePath)) {
                    try (OutputStream out = new FileOutputStream(absolutePath + File.separator + fileNameInStorage)) {
                        IOUtils.copy(inputStream, out);
                    }
                } else {
                    throw new Exception("Could not write directory: " + absolutePath);
                }
            } else {
                throw new Exception("File Storage Path not found");
            }
        } catch (Exception ex) {
            logger.error(ex);
            isSuccess = false;
        }
        return isSuccess;
    }

    public static void writeNonEmptyListAsJsonFile(String absolutePath, List list, String fileName) throws IOException {
        if(list != null && !list.isEmpty()) {
            writeObjectAsJsonFile(absolutePath, list, fileName);
        }
    }

    public static void writeObjectAsJsonFile(String absolutePath, Object obj, String fileName) throws IOException {
        if(obj != null) {
            OutputStream outputStream = new FileOutputStream(absolutePath + File.separator + fileName + ".json");
            try {
                ObjectWriter ow = new ObjectMapper().writer().withDefaultPrettyPrinter();
                ow.writeValue(outputStream, obj);
            } finally {
                outputStream.close();
            }
        }
    }

    public static <T> List<T> readListFromFile(String directory, String fileName, Class<T> className) throws IOException, ClassNotFoundException {
        File file = new File(directory + File.separator + fileName);
        if(file.exists()) {
            ObjectMapper mapper = new ObjectMapper();
            mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES,false);
            Class<T[]> arrayClass = (Class<T[]>) Class.forName("[L" + className.getName() + ";");
            T[] objects = mapper.readValue(file, arrayClass);
            return Arrays.asList(objects);
        }
        return new ArrayList<>();
    }

    public static <T> T readObjFromFile(String directory, String fileName, Class<T> className) throws IOException, ClassNotFoundException {
        File file = new File(directory + File.separator + fileName);
        if(file.exists()) {
            ObjectMapper mapper = new ObjectMapper();
            mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES,false);
            Class<T> objClass = (Class<T>) Class.forName(className.getName());
            T object = mapper.readValue(file, objClass);
            return object;
        }
        return null;
    }

    public static void unzip(MultipartFile file, String destDirectory) throws IOException {
        File destDir = new File(destDirectory);
        if (!destDir.exists()) {
            destDir.mkdir();
        }
        ZipInputStream zipIn = new ZipInputStream(file.getInputStream());
        ZipEntry entry = zipIn.getNextEntry();
        // iterates over entries in the zip file
        while (entry != null) {
            validateZipEntry(destDir, entry);
            String filePath = destDirectory + File.separator + entry.getName();
            if (!entry.isDirectory()) {
                // if the entry is a file, extracts it
                extractFile(zipIn, filePath);
            } else {
                // if the entry is a directory, make the directory
                File dir = new File(filePath);
                dir.mkdirs();
            }
            zipIn.closeEntry();
            entry = zipIn.getNextEntry();
        }
        zipIn.close();
    }
    /**
     * Extracts a zip entry (file entry)
     * @param zipIn
     * @param filePath
     * @throws IOException
     */
    private static void extractFile(ZipInputStream zipIn, String filePath) throws IOException {
        File file = new File(filePath);
        File parent = file.getParentFile();
        if(!parent.isDirectory()) {
            parent.mkdirs();
        }
        BufferedOutputStream bos = new BufferedOutputStream(new FileOutputStream(filePath));
        byte[] bytesIn = new byte[2048];
        int read;
        while ((read = zipIn.read(bytesIn)) != -1) {
            bos.write(bytesIn, 0, read);
        }
        bos.close();
    }

    private static void validateZipEntry(File destinationDir, ZipEntry zipEntry) throws IOException {
        File destFile = new File(destinationDir, zipEntry.getName());

        String destDirPath = destinationDir.getCanonicalPath();
        String destFilePath = destFile.getCanonicalPath();
        // This will guard against writing files to the file system outside of the target folder.
        // This vulnerability is called Zip Slip and you can read more about it here: https://snyk.io/research/zip-slip-vulnerability
        if (!destFilePath.startsWith(destDirPath + File.separator)) {
            throw new IOException("Entry is outside of the target dir: " + zipEntry.getName());
        }
    }

    public static byte[] readFileFromLink(String link) throws IOException {
        URL url = new URL(link);
        try(InputStream is = url.openStream()) {
            return IOUtils.toByteArray(is);
        }
    }
    public static String readFilenameFromLink(String link) {
        return FilenameUtils.getName(link);
    }

    public static boolean validateFileExists(String fileName) {
        return new File(fileName).isFile();
    }

    public static void unzipGzip(String source, String target) throws IOException {
        Path sourcePath = Paths.get(source);
        Path targetPath = Paths.get(target);
        File destDir = targetPath.toFile();
        if (!destDir.exists()) {
            destDir.mkdir();
        }

        validateGzipFilePath(destDir, destDir.getName() + ".log");

        File targetFile = new File(destDir, destDir.getName() + ".log");
        targetFile.getParentFile().mkdirs();
        targetFile.createNewFile();
        FileOutputStream fos = new FileOutputStream(targetFile, false);
        try (GZIPInputStream gis = new GZIPInputStream(
                new FileInputStream(sourcePath.toFile()))) {

            // copy GZIPInputStream to FileOutputStream
            byte[] buffer = new byte[5242880];
            int len;
            while ((len = gis.read(buffer)) > 0) {
                fos.write(buffer, 0, len);
            }
            fos.close();
        } catch (Exception ex) {
            System.out.println(destDir.getName() + ".log");
            logger.error(ex);
        }
    }

    public static byte[] getGzipBuffer(String source) throws IOException {
        byte[] buffer;
        Path sourcePath = Paths.get(source);

        try (GZIPInputStream gis = new GZIPInputStream(
                new FileInputStream(sourcePath.toFile()))) {

            buffer = gis.readAllBytes();
        } catch (Exception ex) {
            buffer = new byte[10];
            System.out.println(sourcePath.getFileName());
            logger.error(ex);
        }

        return buffer;
    }

    private static void validateGzipFilePath(File destinationDir, String fileName) throws IOException {
        File destFile = new File(destinationDir, fileName);

        String destDirPath = destinationDir.getCanonicalPath();
        String destFilePath = destFile.getCanonicalPath();
        // This will guard against writing files to the file system outside of the target folder.
        // This vulnerability is called Zip Slip and you can read more about it here: https://snyk.io/research/zip-slip-vulnerability
        if (!destFilePath.startsWith(destDirPath + File.separator)) {
            throw new IOException("Entry is outside of the target dir: " + fileName);
        }
    }

    public static void createFile(String destination, String fileName, String extention) throws IOException {
        String fileFullName = destination;
        if (!isNull(fileName)) {
            fileFullName = fileFullName + fileName;
        }

        if (!isNull(extention)) {
            fileFullName = fileFullName + "." + extention;
        }
        File targetFile = new File(fileFullName);
        targetFile.getParentFile().mkdirs();
        targetFile.createNewFile();
    }

    public static void writeToFile(String str, String filePath, boolean shouldAppend) throws IOException {
        BufferedWriter writer = new BufferedWriter(new FileWriter(filePath));
        writer.write(str);
        writer.close();
    }
}
