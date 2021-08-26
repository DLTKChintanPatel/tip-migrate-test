// LINT_TAG EC64FABAD56E80B574C36437B7EC3545909290B5B5D302BE634AD4AE86ED1F79
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import net.sf.jasperreports.engine.DefaultJasperReportsContext;
import net.sf.jasperreports.engine.JRPropertiesUtil;
import net.sf.jasperreports.engine.JasperReportsContext;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStreamReader;
import java.lang.reflect.Method;
import java.util.Enumeration;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Properties;

public final class PropertyUtil {

    final static Logger logger = LogManager.getLogger(PropertyUtil.class);
    private static Properties languageProperties;
    private static Properties systemProperties;
    
    private static final String DEFAULT_LANGUAGE_EXTENSION = "en_US"; //language.properties.en_US

    private static void initApplicationProperties(String contextPath, String extensionOfLanguageToUpload) throws FileNotFoundException, IOException {
        if (languageProperties == null) {
            String languageFilesDir = contextPath + File.separator + "WEB-INF" + File.separator + "lang" + File.separator;
            
            if(extensionOfLanguageToUpload == null || extensionOfLanguageToUpload.trim().length()<=0) {
                extensionOfLanguageToUpload = DEFAULT_LANGUAGE_EXTENSION;
            }

            File systemLanguageFileToLoad = new File(languageFilesDir + "language.properties."+extensionOfLanguageToUpload);
            if (!systemLanguageFileToLoad.isFile() || !systemLanguageFileToLoad.exists() || !systemLanguageFileToLoad.canRead()) {
                logger.error("We DO NOT have the permission to read the language property file specified with extension :"+extensionOfLanguageToUpload);
                extensionOfLanguageToUpload = DEFAULT_LANGUAGE_EXTENSION;
                systemLanguageFileToLoad = new File(languageFilesDir + "language.properties."+extensionOfLanguageToUpload);
            }
            FileInputStream fileInput = null;
            InputStreamReader inputRead = null;
            if(systemLanguageFileToLoad.isFile() && systemLanguageFileToLoad.exists() && systemLanguageFileToLoad.canRead()) {
                fileInput = new FileInputStream(systemLanguageFileToLoad);
                inputRead = new InputStreamReader(fileInput, "UTF8");
                languageProperties = new Properties();
                languageProperties.load(inputRead);
                inputRead.close();
                fileInput.close();
                fileInput = null;
            } else {
                logger.error("We DO NOT have the permission to read the default language property file OR it does NOT exist");
            }


            File customLanguageFileToLoad = new File(languageFilesDir + "custom" + File.separator + "language.properties."+extensionOfLanguageToUpload);
            if(customLanguageFileToLoad.isFile() && customLanguageFileToLoad.exists() && customLanguageFileToLoad.canRead()) {
                fileInput = new FileInputStream(customLanguageFileToLoad);
                inputRead = new InputStreamReader(fileInput, "UTF8");
                if(languageProperties == null) {
                    languageProperties = new Properties();
                }
                languageProperties.load(inputRead);
                inputRead.close();
                fileInput.close();
                fileInput = null;
            } else {
                logger.info("We DO NOT have the permission to read the custom language property file OR it does NOT exist");
            }
               
        }
    }
    
    public static void initSystemProperties(String contextPath) throws FileNotFoundException, IOException {
        if (systemProperties == null) {
            String propertyFilesDir1 = contextPath + File.separator + "WEB-INF" + File.separator;
            File systemPropFileToLoad1 = new File(propertyFilesDir1 + "system.properties");
            FileInputStream fileInput1 = null;
            JasperReportsContext jasperReportsContext = DefaultJasperReportsContext.getInstance();
            JRPropertiesUtil jrPropertiesUtil = JRPropertiesUtil.getInstance(jasperReportsContext);
            jrPropertiesUtil.setProperty("net.sf.jasperreports.awt.ignore.missing.font", "true");
            if (systemPropFileToLoad1.isFile() && systemPropFileToLoad1.exists() && systemPropFileToLoad1.canRead()) {
                fileInput1 = new FileInputStream(systemPropFileToLoad1);
                systemProperties = new Properties();
                systemProperties.load(fileInput1);
                fileInput1.close();
                fileInput1 = null;

                /** Setting the system properties -- starts */
                Iterator sysPropIter = systemProperties.entrySet().iterator();
                while (sysPropIter.hasNext()) {
                    Map.Entry<String, String> pair = (Map.Entry<String, String>) sysPropIter.next();
                    System.setProperty(pair.getKey(), pair.getValue());
                }
                /** Setting the system properties -- ends */

            } else {
                logger.error("We DO NOT have the permission to read the system property file OR it does NOT exist");
            }
            String propertyFilesDir2 = contextPath.split("TipQAWeb")[0];
            File systemPropFileToLoad2 = new File(propertyFilesDir2 + "system.properties");
            FileInputStream fileInput2 = null;
            if (systemPropFileToLoad2.isFile() && systemPropFileToLoad2.exists() && systemPropFileToLoad2.canRead()) {
                fileInput2 = new FileInputStream(systemPropFileToLoad2);
                systemProperties.load(fileInput2);
                fileInput2.close();
                fileInput2 = null;
                /** Setting the system properties -- starts */
                Iterator sysPropIter = systemProperties.entrySet().iterator();
                while (sysPropIter.hasNext()) {
                    Map.Entry<String, String> pair = (Map.Entry<String, String>) sysPropIter.next();
                    System.setProperty(pair.getKey(), pair.getValue());
                }
                /** Setting the system properties -- ends */
            } else {
                logger.error("We DO NOT have the permission to read the system property file to override or file does not exist");
            }
        }
    }
    /**
     * TODO : Need to revisit the below logic and ensure this is the best
     * practice to load and convert property file to JSON. Can we use
     * JavaPropsMapper ???
     */
    private static ArrayNode buildAndReturnPropertyObjectAsJSON(Properties properties) {
        ArrayNode arrayNode = null;
        if (properties != null) {
            ObjectMapper mapper = new ObjectMapper();
            arrayNode = mapper.createArrayNode();
            ObjectNode objectNode = mapper.createObjectNode();

            Enumeration enuKeys = properties.keys();
            while (enuKeys.hasMoreElements()) {
                String key = (String) enuKeys.nextElement();
                String value = properties.getProperty(key);
                objectNode.put(key, value);
            }
            arrayNode.add(objectNode);
        }
        return arrayNode;
    }

    public static String getString(String key) {

        String translatedString = key;
        if (languageProperties != null && languageProperties.containsKey(key)) {
            translatedString = languageProperties.getProperty(key);
        }
        return translatedString;
    }
    
    public static String getSystemPropertiesValue(String key) {
        String propertiesValue = key;
        if(systemProperties != null && systemProperties.containsKey(key)) {
            propertiesValue = systemProperties.getProperty(key);
        }
        return propertiesValue;
    }
    
    public static Object getSystemPropertyObjectAsJSON(String contextPath) {
        Object propertyObjectAsJSON = "ERROR";
        if(contextPath == null || contextPath.trim().length() <= 0) {
            throw new IllegalArgumentException("Context Path cannot be NULL or Empty.");
        }
        
        try {
            initSystemProperties(contextPath);
            propertyObjectAsJSON = buildAndReturnPropertyObjectAsJSON(systemProperties);

        } catch (Exception ex) {
            logger.error("Exception occured while loading property files.", ex);
        }
        return propertyObjectAsJSON;
    }
    public static void resetLoadedUIStrings() {
        languageProperties = null;
    }    
    public static Object getAllPropertyObjectsAsJSON(String contextPath, String extensionOfLanguageToUpload) {
        Object propertyObjectAsJSON = "ERROR";
        if (contextPath == null || contextPath.trim().length() <= 0) {
            throw new IllegalArgumentException("Context Path cannot be NULL or Empty.");
        }

        try {
            initApplicationProperties(contextPath, extensionOfLanguageToUpload);
            ArrayNode arrayNode = buildAndReturnPropertyObjectAsJSON(languageProperties);

            initSystemProperties(contextPath);
            ArrayNode sysPropertyArrayNode = buildAndReturnPropertyObjectAsJSON(systemProperties);

            if (arrayNode != null) {
                JsonNode mergedNode = merge(arrayNode.get(0), sysPropertyArrayNode.get(0));
                ObjectMapper mapper = new ObjectMapper();
                arrayNode = mapper.createArrayNode();
                arrayNode.insert(0, mergedNode);
            } else {
                arrayNode = sysPropertyArrayNode;
            }
            propertyObjectAsJSON = arrayNode;

        } catch (Exception ex) {
            logger.error("Exception occured while loading property files.", ex);
        }
        return propertyObjectAsJSON;
    }
    
    private static JsonNode merge(JsonNode mainNode, JsonNode updateNode) {

        Iterator<String> fieldNames = updateNode.fieldNames();
        while (fieldNames.hasNext()) {
            String fieldName = fieldNames.next();
            JsonNode jsonNode = mainNode.get(fieldName);
            if (jsonNode != null && jsonNode.isObject()) {
                merge(jsonNode, updateNode.get(fieldName));
            } else {
                if (mainNode instanceof ObjectNode) {
                    JsonNode value = updateNode.get(fieldName);
                    ((ObjectNode) mainNode).put(fieldName, value);
                }
            }
        }
        return mainNode;
    }

    public static Map<String, Method> getPropertyToMethodMap(String [] properties, List<Method> methods, String methodType) {
        Map<String, Method> result = new HashMap<>();
        try {
            String methodName;
            methodType = methodType.substring(0, 3);
            for (String prop : properties) {
                for (Method method : methods) {
                    methodName = method.getName();
                    if (Objects.equals((methodType + prop).toLowerCase(), methodName.toLowerCase())) {
                        result.put(prop, method);
                        break;
                    }
                }
            }
        } catch (Exception ex) {
            ex.printStackTrace();
            logger.error(ex);
        }
        return result;
    }

}
