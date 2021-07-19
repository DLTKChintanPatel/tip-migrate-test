// LINT_TAG 1B76D5FFA4671D6A5CE081D8D786FAF475336EDE552B5CD30BCFA73DEE8161BF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.core.JsonFactory;
import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectWriter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Stream;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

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

    public static <T> List<T> readListFromInputStream(InputStream inputStream, Class<T> className) throws IOException, ClassNotFoundException {
        // TODO: extract zip first and then try to locate file and do stuff
        JsonFactory jsonFactory = new JsonFactory();
        ByteArrayOutputStream a = new ByteArrayOutputStream();
        byte[] buffer = new byte[0xFFFF];
        for (int len = inputStream.read(buffer); len != -1; len = inputStream.read(buffer)) {
            a.write(buffer, 0, len);
        }
        ObjectMapper mapper = new ObjectMapper();
        mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES,false);
        Class<T[]> arrayClass = (Class<T[]>) Class.forName("[L" + className.getName() + ";");
        T[] objects = mapper.readValue(a.toByteArray(), arrayClass);
        return Arrays.asList(objects);
    }

    public static <T> T readObjectFromInputStream(InputStream inputStream, Class<T> className) throws IOException {
        ObjectMapper mapper = new ObjectMapper();
        ByteArrayOutputStream a = new ByteArrayOutputStream();
        byte[] buffer = new byte[0xFFFF];
        for (int len = inputStream.read(buffer); len != -1; len = inputStream.read(buffer)) {
            a.write(buffer, 0, len);
        }
        mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES,false);
        return mapper.readValue(a.toByteArray(), className);
    }

    public void unzip(MultipartFile file, String destDirectory) throws IOException {
        File destDir = new File(destDirectory);
        if (!destDir.exists()) {
            destDir.mkdir();
        }
        ZipInputStream zipIn = new ZipInputStream(file.getInputStream());
        ZipEntry entry = zipIn.getNextEntry();
        // iterates over entries in the zip file
        while (entry != null) {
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
    private void extractFile(ZipInputStream zipIn, String filePath) throws IOException {
        BufferedOutputStream bos = new BufferedOutputStream(new FileOutputStream(filePath));
        byte[] bytesIn = new byte[2048];
        int read;
        while ((read = zipIn.read(bytesIn)) != -1) {
            bos.write(bytesIn, 0, read);
        }
        bos.close();
    }

}
