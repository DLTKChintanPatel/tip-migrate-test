package com.tiptech.tipqadatamodel.util;

import java.io.File;
import java.io.FileInputStream;
import java.io.FilenameFilter;
import java.util.Properties;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public final class PropertyUtil {

    final static Logger logger = LogManager.getLogger(PropertyUtil.class);
    private static Properties languageProperties;

    private static final String DEFAULT_LANGUAGE_FILENAME = "language.properties.en_US";

    private static void initLanguageProperties() {
        if (languageProperties == null) {
            try {
                String propFile;
                //String dir = absoluteContexPath + File.separator + "WEB-INF" + File.separator + "parse" + File.separator;
                String dir = "WEB-INF" + File.separator + "parse" + File.separator;
                File dirObj = new File(dir);

                File[] fileList = dirObj.listFiles(new FilenameFilter() {
                    @Override
                    public boolean accept(File dirObj, String filename) {
                        return filename.equals("parsing.properties");
                    }
                });
                if (fileList != null) {
                    propFile = fileList[0].getAbsolutePath();
                } else {
                    propFile = dir + DEFAULT_LANGUAGE_FILENAME;
                }

                File file = new File(propFile);
                logger.debug("Language properties path is : " + propFile);
                languageProperties = new Properties();
                if (file.exists() && file.canRead()) {

                    FileInputStream fileInput = new FileInputStream(file);
                    languageProperties.load(fileInput);

                } else {
                    logger.error("We DO NOT have the permission to read the language property file OR it does NOT exist");

                }
            } catch (Exception ex) {
                ex.printStackTrace();
                logger.error(ex);
            }
        }
    }

    public static String getString(String key) {

        String translatedString = key;
        if (languageProperties == null) {
            initLanguageProperties();
        }
        if (languageProperties.containsKey(key)) {
            translatedString = languageProperties.getProperty(key);
        }
        return translatedString;
    }
}
