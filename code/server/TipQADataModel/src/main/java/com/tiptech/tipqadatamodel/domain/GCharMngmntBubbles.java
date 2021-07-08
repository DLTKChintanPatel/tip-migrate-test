// LINT_TAG 65E0CFF9ADB922DFB4C110888FD3A731AB9EAABF81B424E8ECB070B10AAB8A34
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import javax.persistence.Basic;
import javax.persistence.Column;
import javax.persistence.FetchType;
import javax.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

public class GCharMngmntBubbles {

    private long gCharMngmntBubblesPk;
    private long gCharManagementPk;
    private Long bubbleNo;

    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name="ATTRIBUTES", columnDefinition="CLOB", nullable=true)
    private Clob bubbleLocation;
    private String bubbleState;
    private String bubbleText;
    private String bubbleType;
    private String businessUnit;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String rStatus;
    private long revision;

    //NON DB FIELDS
    private String bubbleLocationString;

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

    public String getBubbleText() {
        return bubbleText;
    }

    public void setBubbleText(String bubbleText) {
        this.bubbleText = bubbleText;
    }

    public String getBubbleType() {
        return bubbleType;
    }

    public void setBubbleType(String bubbleType) {
        this.bubbleType = bubbleType;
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

    public String getBubbleLocationString() {
        return bubbleLocationString;
    }

    public void setBubbleLocationString(String bubbleLocationString) {
        this.bubbleLocationString = bubbleLocationString;
    }
}
