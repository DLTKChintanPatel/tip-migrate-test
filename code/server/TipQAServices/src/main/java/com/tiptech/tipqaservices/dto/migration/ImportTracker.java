// LINT_TAG DACBCE9B8542B2FD62E8BA9929D9D1006C51AEA191EA97944D99DE1F4E80B5EF
package com.tiptech.tipqaservices.dto.migration;

import java.util.HashSet;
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
    private Set<String> importedNodeSet = new HashSet<>();
    private ImportConfiguration configuration = new ImportConfiguration();
    private MigrationLoggerService migrationLoggerService = new MigrationLoggerService();

    public Set<String> getImportedNodeSet() {
        return importedNodeSet;
    }

    public void setImportedNodeSet(Set<String> importedNodeSet) {
        this.importedNodeSet = importedNodeSet;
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

    public void logSaveSuccessful(String recordType, String recordDetails, OPERATION_TYPE opType) {
        this.migrationLoggerService.info(recordType + "(" + recordDetails + ") has been "+ opType.PastParticiple + " successfully.");
    }

    public void logDuplicate(String recordType, String recordDetails) {
        this.migrationLoggerService.warning(recordType + " (" + recordDetails + ") cannot be inserted as it already exists.");
    }

    public void logException(String recordType, String recordDetails, OPERATION_TYPE opType, Exception ex) {
        this.migrationLoggerService.error("Error encountered while "+ opType.Continuous + " " + recordType + " (" + recordDetails + ").", ex);
    }
}
