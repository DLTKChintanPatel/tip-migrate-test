// LINT_TAG 48202DD5A10C9B94A29653F688B6AEBF52B565C98298591CE23BCF841B9CEB0C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.stream.Stream;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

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
    
}
