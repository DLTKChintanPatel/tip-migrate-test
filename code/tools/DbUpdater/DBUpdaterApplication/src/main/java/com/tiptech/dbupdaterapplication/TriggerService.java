// LINT_TAG 7F9AB20AB183F5380C2945CC60EE43E0887C7E57A3D8CC7E843CCEAF2FF2A9D2
package com.tiptech.dbupdaterapplication;

import com.tiptech.dbupdaterapplication.entities.TriggerDTO;
import com.tiptech.dbupdaterapplication.util.SqlSecurityUtil;
import com.tiptech.dbupdaterapplication.utils.Enums;
import com.tiptech.dto.SqlValidationResult;
import com.tiptech.tipqadatamodel.domain.DomainBase;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.URL;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Enumeration;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class TriggerService {

    private final String TRIGGER_FILE_PATH = Utils.getAppdataDirectory() + File.separator + Settings.triggerSavedFileName;
    final static Logger logger = LogManager.getLogger( TriggerService.class );

    public void disableTriggers() throws Exception {
        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        Connection connection = DatabaseConnection.makeConnection(connectionSettings);
        try {
            List<TriggerDTO> triggersToDisable = getTriggerListToDisable(connectionSettings, connection);
            for (TriggerDTO trigger : triggersToDisable) {
                addDisabledTriggerToFile(trigger);
                enableDisableTrigger(trigger, connectionSettings, connection, false);
            }
        } finally {
            connection.close();
        }
    }

    public boolean isTableExistsInDb(String tableName, ConnectionSettings connectionSettings, Connection connection) throws SQLException {
        boolean isTableExists = false;
        String sql = null;
        PreparedStatement pstmt;
        if("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            sql = "SELECT COUNT(*) FROM ALL_TABLES WHERE OWNER = ? AND TABLE_NAME = ?";

            // Validate SQL query for security before execution
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql);
            if (!sqlValidationResult.isValid()) {
                logger.warn("Invalid SQL query rejected during execution: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            pstmt = connection.prepareStatement(sqlValidationResult.getSanitizedQuery());
            pstmt.setString(1, connectionSettings.getUserName());
            pstmt.setString(2, tableName);
        } else {
            sql = "SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = ?";

            // Validate SQL query for security before execution
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql);
            if (!sqlValidationResult.isValid()) {
                logger.warn("Invalid SQL query rejected during execution: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            pstmt = connection.prepareStatement(sqlValidationResult.getSanitizedQuery());
            pstmt.setString(1, tableName);
        }
        ResultSet rs = pstmt.executeQuery();
        rs.next();
        isTableExists = rs.getInt(1) > 0;
        rs.close();
        return isTableExists;
    }

    public void enableTriggers() throws Exception {
        List<TriggerDTO> disabledTriggers = getDisabledTriggers();
        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        Connection connection = DatabaseConnection.makeConnection(connectionSettings);
        try {
            for (TriggerDTO trigger : disabledTriggers) {
                try {
                    enableDisableTrigger(trigger, connectionSettings, connection, true);
                } catch (Exception e) {
                    if (isTableExistsInDb(trigger.getTableName(), connectionSettings, connection)) {
                        throw e;
                    }
                }
                removeDisabledTriggerFromFile(trigger);
            }
        } finally {
            connection.close();
        }
    }

    private void enableDisableTrigger(TriggerDTO trigger,ConnectionSettings connectionSettings, Connection connection, boolean isEnable) throws SQLException {
        String sql = null;
        String triggerStatus = isEnable ? "ENABLE" : "DISABLE";
        if("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            sql = "ALTER TRIGGER " + trigger.getTriggerName() + " " + triggerStatus;
        } else {
            sql = triggerStatus + " TRIGGER " + trigger.getTriggerName() + " ON " + trigger.getTableName();
        }

        // Validate the trigger operation for security
        SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateTriggerOperation(
            sql, trigger.getTriggerName(), trigger.getTableName(), isEnable, connectionSettings.getDatabaseType());
        if (!sqlValidationResult.isValid()) {
            logger.error("Invalid trigger operation rejected: {}", sqlValidationResult.getMessage());
            throw new IllegalArgumentException("Invalid trigger operation: " + sqlValidationResult.getMessage());
        }

        DatabaseConnection.runAndCloseSql(connection, sqlValidationResult.getSanitizedQuery());
    }

    public static Set<String> readTipqaTriggersFromClasspath() throws Exception {
        Set<String> triggers = new HashSet<>();
        Set<String> excluded = new HashSet<>(Arrays.asList(
                "DmTaskCode.hbm.xml",
                "GEscalationDocument.hbm.xml",
                "GEscalationDocumentHist.hbm.xml",
                "GEscalationDocumentToKeyword.hbm.xml"));

        URL classUrl = DomainBase.class.getClassLoader()
                .getResource(DomainBase.class.getName().replace('.', '/') + ".class");
        if (classUrl == null || !"jar".equals(classUrl.getProtocol())) {
            return triggers;
        }
        String jarPath = classUrl.getPath().substring(5, classUrl.getPath().indexOf('!'));
        jarPath = URLDecoder.decode(jarPath, StandardCharsets.UTF_8);

        Pattern triggerNamePattern = Pattern.compile("\"([^\"]*)\"");
        Pattern createTriggerPattern = Pattern.compile("CREATE OR REPLACE TRIGGER", Pattern.CASE_INSENSITIVE);

        try (JarFile jar = new JarFile(jarPath)) {
            Enumeration<JarEntry> entries = jar.entries();
            while (entries.hasMoreElements()) {
                JarEntry entry = entries.nextElement();
                String name = entry.getName();
                if (!name.startsWith("com/tiptech/tipqadatamodel/domain/") || !name.endsWith(".hbm.xml")) {
                    continue;
                }
                String fileName = name.substring(name.lastIndexOf('/') + 1);
                if (excluded.contains(fileName)) continue;

                try (InputStream is = jar.getInputStream(entry)) {
                    String xml = new String(is.readAllBytes(), StandardCharsets.UTF_8)
                            .replaceFirst("<!DOCTYPE[^>]*>", "");
                    DocumentBuilder builder = DocumentBuilderFactory.newInstance().newDocumentBuilder();
                    Document doc = builder.parse(new java.io.ByteArrayInputStream(xml.getBytes(StandardCharsets.UTF_8)));
                    doc.getDocumentElement().normalize();
                    NodeList nodes = doc.getElementsByTagName("database-object");
                    for (int i = 0; i < nodes.getLength(); i++) {
                        String text = nodes.item(i).getTextContent();
                        if (createTriggerPattern.matcher(text).find()) {
                            Matcher m = triggerNamePattern.matcher(text);
                            if (m.find()) {
                                triggers.add(m.group().replace("\"", ""));
                            }
                        }
                    }
                }
            }
        }
        return triggers;
    }

    private List<String> getIgnoredTriggerList() {
        // this following trigger names will be renamed in x210929c.sql script. So we can not disable them at the start of update process
        return Arrays.asList("AC_ID_ASSOCIATION_SEQ_TR", "AC_ID_ASSOCIATION_AUDIT_SEQ_TR", "Q_SAVED_QUERY_SEC_GRP_REL_TR");
    }

    private List<TriggerDTO> getTriggerListToDisable(ConnectionSettings connectionSettings, Connection connection) throws Exception {
        List<TriggerDTO> databaseTriggers = getActiveTriggers(connectionSettings, connection, false);
        if (connectionSettings.getDatabaseType().equals(Enums.DATABASE_TYPE.MSSQL.getValue())) {
            databaseTriggers.addAll(getActiveTriggers(connectionSettings, connection, true));
        }
        if("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            List<String> ignoredTriggerList = getIgnoredTriggerList();
            List<String> tipqaTriggers = getTipqaTriggers();
            HashMap<String, Boolean> tipqaTriggerMap = new HashMap<>();
            List<TriggerDTO> triggerToDisable = new ArrayList<>();
            tipqaTriggers.forEach(triggerName -> {
                tipqaTriggerMap.put(triggerName, true);
            });
            databaseTriggers.forEach(trigger -> {
                if(!tipqaTriggerMap.containsKey(trigger.getTriggerName()) && !ignoredTriggerList.contains(trigger.getTriggerName())) {
                    triggerToDisable.add(trigger);
                }
            });
            return triggerToDisable;

        }
        return databaseTriggers;
    }

    private List<String> getTipqaTriggers() throws Exception {
        List<String> triggerList = new ArrayList<>();
        String xmlFolderPath = null;
        xmlFolderPath = Utils.copyHbmToDomainXmlFiles();
        File domainFolder = new File(xmlFolderPath);
        File[] listofHbmFiles = domainFolder.listFiles();
        List<File> hbmFileList = new ArrayList<>();
        for(File hbmFile : listofHbmFiles) {
            if(hbmFile.isFile()) {
                String[] fileExtension = hbmFile.getName().split("\\.");
                if (fileExtension[fileExtension.length-1].equals("xml") &&
                        !("DmTaskCode.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as GTaskCode
                        !("GEscalationDocument.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as DmDocument
                        !("GEscalationDocumentHist.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as DmDocumentHist
                        !("GEscalationDocumentToKeyword.hbm.xml".equals(hbmFile.getName()))) { //This files is being compared as DmDocumentToKeyword
                    hbmFileList.add(hbmFile);
                }
            }
        }
        hbmFileList.forEach(file -> {
            try {
                DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
                DocumentBuilder builder = factory.newDocumentBuilder();
                Document doc = builder.parse(file);
                doc.getDocumentElement().normalize();
                NodeList databaseObjectNodes =  doc.getElementsByTagName("database-object");
                Pattern triggerPattern = Pattern.compile("\"([^\"]*)\"");
                for (int index = 0; index < databaseObjectNodes.getLength(); index++) {
                    String text = databaseObjectNodes.item(index).getTextContent();
                    if (Pattern.compile(Pattern.quote("CREATE OR REPLACE TRIGGER"),
                            Pattern.CASE_INSENSITIVE).matcher(text).find()) {
                        Matcher triggerMatcher = triggerPattern.matcher(text);
                        if (triggerMatcher.find()) {
                            triggerList.add(triggerMatcher.group().replace("\"", ""));
                        }
                    }
                }

            } catch (Exception ex) {
                Log.appendLog("Error Occurred while getting Triggers" , ex);
                ex.printStackTrace();
            }
        });
        return triggerList;
    }


    public List<TriggerDTO> getActiveTriggers(ConnectionSettings connectionSettings, Connection connection, boolean isServerTriggers) throws Exception {
        List<TriggerDTO> databaseTriggers = new ArrayList<>();
        ResultSet sqlResult = DatabaseConnection.runSqlQuery(connection, getSqlForTrigger(connectionSettings, isServerTriggers));
        while(sqlResult.next()) {
            String triggerName = sqlResult.getString(1);
            String tableName = sqlResult.getString(2);
            if (connectionSettings.getDatabaseType().equals(Enums.DATABASE_TYPE.MSSQL.getValue()) && tableName == null) {
                String triggerParentType = sqlResult.getString(3);
                tableName = "DATABASE".equals(triggerParentType) ? "DATABASE" : "ALL SERVER";
            }
            databaseTriggers.add(new TriggerDTO(triggerName, tableName));
        }
        return databaseTriggers;
    }

    public String getSqlForTrigger(ConnectionSettings connectionSettings, boolean isServerTriggers) {
        String sql = null;
        if(connectionSettings.getDatabaseType().equalsIgnoreCase("oracle")) {
            sql = "SELECT TRIGGER_NAME, TABLE_NAME FROM ALL_TRIGGERS " +
                    "WHERE OWNER = '" + connectionSettings.getUserName().toUpperCase() + "'" +
                    " AND STATUS = 'ENABLED'";
        } else {
            String triggerTable = isServerTriggers ? "sys.server_triggers" : "sys.triggers";
            sql = "SELECT NAME, OBJECT_NAME(PARENT_ID), PARENT_CLASS_DESC  FROM " + triggerTable +
                    " WHERE IS_DISABLED = 0";
        }

        // Validate SQL query for security before execution
        SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql);
        if (!sqlValidationResult.isValid()) {
            logger.warn("Invalid SQL query rejected during execution: {}", sqlValidationResult.getMessage());
            throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
        }

        return sqlValidationResult.getSanitizedQuery();
    }

    public void addDisabledTriggerToFile(TriggerDTO trigger) throws Exception {
        String triggerString = trigger.getTriggerName() + "#" + trigger.getTableName() + "\n";
        FileOutputStream fileOutputStream = new FileOutputStream(TRIGGER_FILE_PATH, true);
        fileOutputStream.write(triggerString.getBytes());
        fileOutputStream.close();
    }

    public List<TriggerDTO> getDisabledTriggers() throws Exception {
        List<TriggerDTO> triggerList = new ArrayList<>();
        try {
            FileInputStream fileInputStream = new FileInputStream(TRIGGER_FILE_PATH);
            BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(fileInputStream));
            String line;
            while((line = bufferedReader.readLine()) != null ) {
                String[] trigger = line.split("#");
                triggerList.add(new TriggerDTO(trigger[0], trigger[1]));
            }
            bufferedReader.close();
            fileInputStream.close();
        } catch (FileNotFoundException ex) {
           // no trigger to disable.
        }
        return triggerList;
    }

    public void removeDisabledTriggerFromFile(TriggerDTO triggerDTO) throws Exception {
        String trigger = triggerDTO.getTriggerName() + "#" + triggerDTO.getTableName() + "\n";
        Path triggerFilePath = Paths.get(TRIGGER_FILE_PATH);
        String text = Files.readString(triggerFilePath);
        text = text.replace(trigger, "");
        FileOutputStream fileOutputStream = new FileOutputStream(TRIGGER_FILE_PATH);
        fileOutputStream.write(text.getBytes());
        fileOutputStream.close();
    }
}
