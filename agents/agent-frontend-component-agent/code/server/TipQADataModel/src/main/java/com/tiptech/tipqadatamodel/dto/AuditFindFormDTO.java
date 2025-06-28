// LINT_TAG 60C94AF39D6E46BECB8D89A9CA51FBE587E1B7B0ED0E063019E165C1E2C11A6D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class AuditFindFormDTO {
    private long amRecordPk;
    private long amsn;
    private String auditType;
    private String supplier;
    private String siteCode;
    private String factoryCode;
    private String location;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateStarted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)   
    private Date dateCompleted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String customerNumber;
    private String programCode;
    private String project;
    
    public AuditFindFormDTO() {
        
    }
    
    public AuditFindFormDTO(Object[] element) {
        this.amRecordPk = ((Number)element[0]).longValue();
        this.amsn = ((Number)element[1]).longValue();
        this.auditType = (String)element[2];
        this.supplier = (String)element[3];
        this.factoryCode = (String)element[4];
        this.location = (String)element[5];
        this.dateStarted = (Date)element[6];
        this.dateCompleted = (Date)element[7];
        this.dateModified = (Date)element[8];
        this.customerNumber = (String)element[9];
        this.programCode = (String)element[10];
        this.project = (String)element[11];
        this.siteCode = (String)element[12];
    }

    public void setAmRecordPk(long amRecordPk) {
        this.amRecordPk = amRecordPk;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setDateStarted(Date dateStarted) {
        this.dateStarted = dateStarted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public long getAmRecordPk() {
        return amRecordPk;
    }

    public long getAmsn() {
        return amsn;
    }

    public String getAuditType() {
        return auditType;
    }

    public String getSupplier() {
        return supplier;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public String getLocation() {
        return location;
    }

    public Date getDateStarted() {
        return dateStarted;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public String getProgramCode() {
        return programCode;
    }

    public String getProject() {
        return project;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
}
