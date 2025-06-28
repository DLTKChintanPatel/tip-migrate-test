// LINT_TAG FE38912257E26BEACB26DC578D6BD1641CDC284765F79602830B6FDB10065C1
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.dao.GExportImportLogDAO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class ImportTracker {
    public enum OPERATION_TYPE {
        INSERT("inserting", "inserted"),
        FETCH("fetching", "fetched"),
        PROCESS("processing", "processed"),
        DELETE("deleting", "deleted"),
        OVERWRITE("overwriting", "overwritten");
        public final String Continuous;
        public final String PastParticiple;

        OPERATION_TYPE(String continuous, String pastParticiple) {
            this.Continuous = continuous;
            this.PastParticiple = pastParticiple;
        }
    }

    public static String RELATION_LABEL = "relations";
    public static String UI_CONFIGURATION_AND_DATA_SEGMENT = "ui configurations and data segments";

    private String temporaryExtractDirPath;
    private Map<String, FindFormLoginIdDTO> loginIdMap = new HashMap<>();
    private Map<Long, Long> elementExportIdToImportId = new HashMap<>();
    private Set<String> importedNodeSet = new HashSet<>();
    private RecordMapForImport recordMapForImport = new RecordMapForImport();
    private Map<String, List<MigrationAttachmentDTO>> attachmentListByAttachmentKey = new HashMap<>();
    private Map<String, Long> importedAttachmentGrpMap = new HashMap<>();
    private ImportConfiguration configuration = new ImportConfiguration();
    private MigrationLoggerService migrationLoggerService;

    public ImportTracker(GExportImportLogDAO exportImportLogDAO, DateUtils dateUtils, String businessUnit) {
        migrationLoggerService = new MigrationLoggerService(exportImportLogDAO, dateUtils, businessUnit);
    }

    public String getTemporaryExtractDirPath() {
        return temporaryExtractDirPath;
    }

    public void setTemporaryExtractDirPath(String temporaryExtractDirPath) {
        this.temporaryExtractDirPath = temporaryExtractDirPath;
    }

    public Map<String, List<MigrationAttachmentDTO>> getAttachmentListByAttachmentKey() {
        return attachmentListByAttachmentKey;
    }

    public void setAttachmentListByAttachmentKey(Map<String, List<MigrationAttachmentDTO>> attachmentListByAttachmentKey) {
        this.attachmentListByAttachmentKey = attachmentListByAttachmentKey;
    }

    public Map<String, Long> getImportedAttachmentGrpMap() {
        return importedAttachmentGrpMap;
    }

    public void setImportedAttachmentGrpMap(Map<String, Long> importedAttachmentGrpMap) {
        this.importedAttachmentGrpMap = importedAttachmentGrpMap;
    }

    public Set<String> getImportedNodeSet() {
        return importedNodeSet;
    }

    public void setImportedNodeSet(Set<String> importedNodeSet) {
        this.importedNodeSet = importedNodeSet;
    }

    public RecordMapForImport getRecordMapForImport() {
        return recordMapForImport;
    }

    public void setRecordMapForImport(RecordMapForImport recordMapForImport) {
        this.recordMapForImport = recordMapForImport;
    }

    public ImportConfiguration getConfiguration() {
        return configuration;
    }

    public void setConfiguration(ImportConfiguration configuration) {
        this.configuration = configuration;
    }

    public MigrationLoggerService getMigrationLoggerService() {
        return migrationLoggerService;
    }

    public void setMigrationLoggerService(MigrationLoggerService migrationLoggerService) {
        this.migrationLoggerService = migrationLoggerService;
    }

    public void logStart(String loginId, String firstName, String lastName) {
        String name = (StringHelper.denull(firstName) + " " + StringHelper.denull(lastName)).trim();
        this.migrationLoggerService.info("Started Import Parameters by " + loginId + wrapWithParenthesis(name));
    }

    private String wrapWithParenthesis(String str) {
        return StringHelper.isNullorEmpty(str) ? "" : ("(" + str + ")");
    }

    public void logComplete() {
        this.migrationLoggerService.info("Completed Import Parameters");
        this.migrationLoggerService.insertPendingLogsIntoDB();
    }

    public void logSaveSuccessful(String recordType, String recordDetails, OPERATION_TYPE opType) {
        logSaveSuccessful(recordType, recordDetails, opType, false);
    }

    public void logSaveSuccessful(String recordType, String recordDetails, OPERATION_TYPE opType, boolean plural) {
        this.migrationLoggerService.info(recordType + wrapWithParenthesis(recordDetails) + (plural ? " have" : " has") + " been " + opType.PastParticiple + " successfully.");
    }

    public void logDuplicate(String recordType, String recordDetails) {
        this.migrationLoggerService.warning(recordType + " (" + recordDetails + ") cannot be inserted as Import has detected a conflict.");
    }

    public void logProcessing(String recordType, String recordDetails) {
        this.migrationLoggerService.info("Processing " + recordType + wrapWithParenthesis(recordDetails));
    }

    public void logDeleting(String recordType, String recordDetails) {
        this.migrationLoggerService.info("Deleting " + recordType + wrapWithParenthesis(recordDetails));
    }

    public void logException(String recordType, String recordDetails, OPERATION_TYPE opType, Throwable ex) {
        if (opType == null) {
            opType = OPERATION_TYPE.PROCESS;
        }
        this.migrationLoggerService.exception("An exception occurred while " + opType.Continuous + " " + recordType + wrapWithParenthesis(recordDetails) + ".", ex);
    }

    public void logException(String recordType, String recordDetails, Exception ex) {
        this.migrationLoggerService.exception("An exception occurred while processing " + recordType + " (" + recordDetails + ") for import.", ex);
    }

    public void logException(String recordType, String recordDetails, String subRecordType, Exception ex) {
        if (StringHelper.isNullorEmpty(subRecordType)) {
            logException(recordType, recordDetails, ex);
        } else {
            this.migrationLoggerService.exception("An exception occurred while processing " + subRecordType + " for " + recordType + " (" + recordDetails + ") for import.", ex);
        }
    }

    public void logDependencyException(String recordType, Exception ex) {
        this.migrationLoggerService.exception("An exception occurred while importing dependency records for " + recordType + ".", ex);
    }

    public void logExceptionInBatch(String recordType, Exception ex) {
        this.migrationLoggerService.exception("An exception occurred while importing " + recordType + " in batch.", ex);
    }

    public void logSkipRecord(String mainRecordType, String recordDetails, String associatedRecordType) {
        this.migrationLoggerService.warning(mainRecordType + wrapWithParenthesis(recordDetails) + " cannot be processed because the associated " + associatedRecordType + " record does not exist or was not imported successfully.");
    }

    public Map<Long, Long> getElementExportIdToImportId() {
        return elementExportIdToImportId;
    }

    public void setElementExportIdToImportId(Map<Long, Long> elementExportIdToImportId) {
        this.elementExportIdToImportId = elementExportIdToImportId;
    }

    public Map<String, FindFormLoginIdDTO> getLoginIdMap() {
        return loginIdMap;
    }

    public void setLoginIdMap(Map<String, FindFormLoginIdDTO> loginIdMap) {
        this.loginIdMap = loginIdMap;
    }
}
