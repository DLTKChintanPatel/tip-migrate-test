// LINT_TAG 9ED668B3985DEA4F701337739C3F9D86CA9542B441F230B4D41182177082E36

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_EXPORT_IMPORT_LOG")
public class GExportImportLog extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_EXPORT_IMPORT_LOG_PK")
    private long GExportImportLogPk;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "LOG_DATE", nullable = false)
    private Date logDate;
    @Column(name = "LOG_TRACE", nullable = false, length = 255)
    private String logTrace;
    @Column(name = "LOG_LEVEL", nullable = false)
    private int logLevel;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public long getGExportImportLogPk() {
        return GExportImportLogPk;
    }

    public void setGExportImportLogPk(long GExportImportLogPk) {
        this.GExportImportLogPk = GExportImportLogPk;
    }

    public Date getLogDate() {
        return logDate;
    }

    public void setLogDate(Date logDate) {
        this.logDate = logDate;
    }

    public String getLogTrace() {
        return logTrace;
    }

    public void setLogTrace(String logTrace) {
        this.logTrace = logTrace;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public int getLogLevel() {
        return logLevel;
    }

    public void setLogLevel(int logLevel) {
        this.logLevel = logLevel;
    }
}