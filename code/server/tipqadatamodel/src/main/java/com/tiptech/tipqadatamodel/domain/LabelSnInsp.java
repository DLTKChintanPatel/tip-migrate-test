// LINT_TAG 97C4E3CFC7F395A24C71F0EAA027DF58E4C5E9B67CAC5328B1FD5A509EF5632C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

public class LabelSnInsp extends DomainBase {
    private long labelSnInspId;
    private String businessUnit;
    private String operator;
    private String operationCode;
    private String serialNumber;
    private String partNumber;
    private String defectCode;
    private String defectDesc;
    private String retest;
    private Date dateGenerated;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "COMMENTS", columnDefinition = "CLOB", nullable = true)
    private Clob comments;

    public long getLabelSnInspId() {
        return labelSnInspId;
    }

    public void setLabelSnInspId(long labelSnInspId) {
        this.labelSnInspId = labelSnInspId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefectDesc() {
        return defectDesc;
    }

    public void setDefectDesc(String defectDesc) {
        this.defectDesc = defectDesc;
    }

    public String getRetest() {
        return retest;
    }

    public void setRetest(String retest) {
        this.retest = retest;
    }

    public Date getDateGenerated() {
        return dateGenerated;
    }

    public void setDateGenerated(Date dateGenerated) {
        this.dateGenerated = dateGenerated;
    }

    public Clob getComments() {
        return comments;
    }

    public void setComments(Clob comments) {
        this.comments = comments;
    }
}
