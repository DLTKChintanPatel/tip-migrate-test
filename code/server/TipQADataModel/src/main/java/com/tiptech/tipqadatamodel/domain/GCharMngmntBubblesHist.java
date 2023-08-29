// LINT_TAG 31EF2D90156B21F7E4E490989849FAC25334F272ADD0C25CFAA32C98973A02EC
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

public class GCharMngmntBubblesHist extends DomainBase  {

    private long gCharMngmntBubblesHistPk;
    private long gCharMngmntBubblesPk;
    private long gCharManagementPk;
    private Long bubbleNo;
    private String bubbleState;
    private String bubbleType;
    private String mappedField;
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String rStatus;
    private long revision;
    private long pageNo;
    private String bubbleLocation;
    private String bubbleText;
    private String charDimProperties;
    private String critRecordList;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CHAR_DIM_PROPERTIES", columnDefinition = "CLOB", nullable = true)
    private Clob charDimPropertiesClob;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "BUBBLE_TEXT", columnDefinition = "CLOB", nullable = true)
    private Clob bubbleTextClob;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "BUBBLE_LOCATION", columnDefinition = "CLOB", nullable = true)
    private Clob bubbleLocationClob;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CRIT_RECORD_LIST", columnDefinition = "CLOB", nullable = true)
    private Clob critRecordListClob;
    private long mappedFieldRelPk;
    private String bubbleAdditionalProperties;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "BUBBLE_ADDITIONAL_PROPERTIES", columnDefinition = "CLOB", nullable = true)
    private Clob bubbleAdditionalPropertiesClob;

    public String getBubbleAdditionalProperties() {
        return bubbleAdditionalProperties;
    }

    public void setBubbleAdditionalProperties(String bubbleAdditionalProperties) throws Exception {
        this.bubbleAdditionalProperties = bubbleAdditionalProperties;
        this.bubbleAdditionalPropertiesClob = StringHelper.stringToClob(bubbleAdditionalProperties);
    }

    public Clob getBubbleAdditionalPropertiesClob() {
        return bubbleAdditionalPropertiesClob;
    }

    public void setBubbleAdditionalPropertiesClob(Clob bubbleAdditionalPropertiesClob) throws Exception {
        this.bubbleAdditionalPropertiesClob = bubbleAdditionalPropertiesClob;
        this.bubbleAdditionalProperties = StringHelper.clobToString(bubbleAdditionalPropertiesClob);
    }

    public long getMappedFieldRelPk() {
        return mappedFieldRelPk;
    }

    public void setMappedFieldRelPk(long mappedFieldRelPk) {
        this.mappedFieldRelPk = mappedFieldRelPk;
    }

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

    public String getBubbleState() {
        return bubbleState;
    }

    public void setBubbleState(String bubbleState) {
        this.bubbleState = bubbleState;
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

    public long getPageNo() {
        return pageNo;
    }

    public void setPageNo(long pageNo) {
        this.pageNo = pageNo;
    }

    public String getBubbleLocation() {
        return bubbleLocation;
    }

    public void setBubbleLocation(String bubbleLocation) throws Exception {
        this.bubbleLocation = bubbleLocation;
        this.bubbleLocationClob = StringHelper.stringToClob(bubbleLocation);
    }

    public String getBubbleText() {
        return bubbleText;
    }

    public void setBubbleText(String bubbleText) throws Exception {
        this.bubbleText = bubbleText;
        this.bubbleTextClob = StringHelper.stringToClob(bubbleText);
    }

    public String getCharDimProperties() {
        return charDimProperties;
    }

    public void setCharDimProperties(String charDimProperties) throws Exception {
        this.charDimProperties = charDimProperties;
        this.charDimPropertiesClob = StringHelper.stringToClob(charDimProperties);
    }

    public Clob getCharDimPropertiesClob() {
        return charDimPropertiesClob;
    }

    public void setCharDimPropertiesClob(Clob charDimPropertiesClob) throws Exception {
        this.charDimPropertiesClob = charDimPropertiesClob;
        this.charDimProperties = StringHelper.clobToString(charDimPropertiesClob);
    }

    public Clob getBubbleTextClob() {
        return bubbleTextClob;
    }

    public void setBubbleTextClob(Clob bubbleTextClob) throws Exception {
        this.bubbleTextClob = bubbleTextClob;
        this.bubbleText = StringHelper.clobToString(bubbleTextClob);
    }

    public Clob getBubbleLocationClob() {
        return bubbleLocationClob;
    }

    public void setBubbleLocationClob(Clob bubbleLocationClob) throws Exception {
        this.bubbleLocationClob = bubbleLocationClob;
        this.bubbleLocation = StringHelper.clobToString(bubbleLocationClob);
    }

    public String getCritRecordList() {
        return critRecordList;
    }

    public void setCritRecordList(String critRecordList) throws Exception {
        this.critRecordList = critRecordList;
        this.critRecordListClob = StringHelper.stringToClob(critRecordList);
    }

    public Clob getCritRecordListClob() {
        return critRecordListClob;
    }

    public void setCritRecordListClob(Clob critRecordListClob) throws Exception {
        this.critRecordListClob = critRecordListClob;
        this.bubbleLocation = StringHelper.clobToString(critRecordListClob);
    }
}
