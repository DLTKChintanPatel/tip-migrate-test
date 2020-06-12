// LINT_TAG 1B76D5FFA4671D6A5CE081D8D786FAF475336EDE552B5CD30BCFA73DEE8161BF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.stream.Stream;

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
        File directoryObj = new File(directory);
        return directoryObj.exists();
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

}
