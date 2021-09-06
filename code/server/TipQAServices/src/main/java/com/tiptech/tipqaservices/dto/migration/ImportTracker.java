// LINT_TAG 70C69BE082FF005D659C4A9B284E808C42D79AAD623C9631938FF5D3168BEEBD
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
        OVERWRITE("overwriting", "overwritten");
        public final String Continuous;
        public final String PastParticiple;

        OPERATION_TYPE(String continuous, String pastParticiple) {
            this.Continuous = continuous;
            this.PastParticiple = pastParticiple;
        }
    }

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
        if(!name.isEmpty()) {
            name = "(" + name + ")";
        }
        this.migrationLoggerService.log("Started Import Parameters by " +loginId + name);
    }

    public void logComplete() {
        this.migrationLoggerService.log("Completed Import Parameters");
        this.migrationLoggerService.insertPendingLogsIntoDB();
    }

    public void logSaveSuccessful(String recordType, String recordDetails, OPERATION_TYPE opType) {
        this.migrationLoggerService.info(recordType + "(" + recordDetails + ") has been " + opType.PastParticiple + " successfully.");
    }

    public void logDuplicate(String recordType, String recordDetails) {
        this.migrationLoggerService.warning(recordType + " (" + recordDetails + ") cannot be inserted as it already exists.");
    }

    public void logException(String recordType, String recordDetails, OPERATION_TYPE opType, Throwable ex) {
        this.migrationLoggerService.error("Error encountered while " + opType.Continuous + " " + recordType + " (" + recordDetails + ").", ex);
    }

    public void logException(String recordType, String recordDetails, Exception ex) {
        this.migrationLoggerService.error("Error encountered while processing " + recordType + " (" + recordDetails + ") for import.", ex);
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
