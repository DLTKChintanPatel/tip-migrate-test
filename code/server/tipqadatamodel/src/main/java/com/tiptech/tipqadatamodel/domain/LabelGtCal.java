// LINT_TAG 97C4E3CFC7F395A24C71F0EAA027DF58E4C5E9B67CAC5328B1FD5A509EF5632C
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
@Table(name = "LABEL_GT_CAL")
public class LabelGtCal extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "LABEL_GT_CAL_ID")
    private long labelGtCalId;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TOOL_NUM", length = 32)
    private String toolNum;
    @Column(name = "TOOL_DESC", length = 40)
    private String toolDesc;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "CAL_COMPLETE_DATE", length = 8)
    private Date calCompleteDate;
    @Column(name = "CAL_DUE_DATE", length = 8)
    private Date calDueDate;
    @Column(name = "PASS_FAIL", length = 1)
    private String passFail;
    @Column(name = "CERT_NUMBER", length = 30)
    private String certNumber;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_GENERATED", nullable = false, length = 8)
    private Date dateGenerated;

    public long getLabelGtCalId() {
        return labelGtCalId;
    }

    public void setLabelGtCalId(long labelGtCalId) {
        this.labelGtCalId = labelGtCalId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolDesc() {
        return toolDesc;
    }

    public void setToolDesc(String toolDesc) {
        this.toolDesc = toolDesc;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Date getCalCompleteDate() {
        return calCompleteDate;
    }

    public void setCalCompleteDate(Date calCompleteDate) {
        this.calCompleteDate = calCompleteDate;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public String getPassFail() {
        return passFail;
    }

    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

    public String getCertNumber() {
        return certNumber;
    }

    public void setCertNumber(String certNumber) {
        this.certNumber = certNumber;
    }

    public Date getDateGenerated() {
        return dateGenerated;
    }

    public void setDateGenerated(Date dateGenerated) {
        this.dateGenerated = dateGenerated;
    }
}