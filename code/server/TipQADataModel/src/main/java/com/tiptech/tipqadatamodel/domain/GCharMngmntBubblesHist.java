// LINT_TAG B7539529810CDB9D3AE039E62671F57E938E45941DA5549F6915C51C9999AE0B
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.sql.Clob;
import java.util.Date;

public class GCharMngmntBubblesHist extends DomainBase  {

    private long gCharMngmntBubblesHistPk;
    private long gCharMngmntBubblesPk;
    private long gCharManagementPk;
    private Long bubbleNo;
    private Clob bubbleLocation;
    private String bubbleState;
    private Clob bubbleText;
    private String bubbleType;
    private String mappedField;
    private Clob charDimProperties;
    private String businessUnit;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String rStatus;
    private long revision;

    public long getgCharMngmntBubblesHistPk() {
        return gCharMngmntBubblesHistPk;
    }

    public void setgCharMngmntBubblesHistPk(long gCharMngmntBubblesHistPk) {
        this.gCharMngmntBubblesHistPk = gCharMngmntBubblesHistPk;
    }

    public long getgCharMngmntBubblesPk() {
        return gCharMngmntBubblesPk;
    }

    public void setgCharMngmntBubblesPk(long gCharMngmntBubblesPk) {
        this.gCharMngmntBubblesPk = gCharMngmntBubblesPk;
    }

    public long getgCharManagementPk() {
        return gCharManagementPk;
    }

    public void setgCharManagementPk(long gCharManagementPk) {
        this.gCharManagementPk = gCharManagementPk;
    }

    public Long getBubbleNo() {
        return bubbleNo;
    }

    public void setBubbleNo(Long bubbleNo) {
        this.bubbleNo = bubbleNo;
    }

    public Clob getBubbleLocation() {
        return bubbleLocation;
    }

    public void setBubbleLocation(Clob bubbleLocation) {
        this.bubbleLocation = bubbleLocation;
    }

    public String getBubbleState() {
        return bubbleState;
    }

    public void setBubbleState(String bubbleState) {
        this.bubbleState = bubbleState;
    }

    public Clob getBubbleText() {
        return bubbleText;
    }

    public void setBubbleText(Clob bubbleText) {
        this.bubbleText = bubbleText;
    }

    public String getBubbleType() {
        return bubbleType;
    }

    public void setBubbleType(String bubbleType) {
        this.bubbleType = bubbleType;
    }

    public String getMappedField() {
        return mappedField;
    }

    public void setMappedField(String mappedField) {
        this.mappedField = mappedField;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Clob getCharDimProperties() {
        return charDimProperties;
    }

    public void setCharDimProperties(Clob charDimProperties) {
        this.charDimProperties = charDimProperties;
    }
}
