// LINT_TAG 862BBD736A72550BF93B28E7CF89C1E299DCD00D90269481505483ECE578ED56
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class ImSetup extends DomainBase {

    private String allowShelfLifeExpirationEntry;
    private String businessUnit;
    private Long commentsAttachmentGrp;
    private Long commentsMtsn;
    private String locateCodeValidate;
    private String reqToolNum;
    private long revision;
    private String revisedBy;
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @JsonSerialize(using = UTCDateSerializer.class)
    private Date revisionDate;
    private String toolNumValidate;
    private String matlOverConsNotifTemplate;
    private Long imSetupPk;
    private String autoGenLabel;
    private String matlAllocProjectValidate;
    private String gtype;
    private String stockRoom;
    private String stockRoomLocation;
    private String stockRoomLocationValidate;

    public ImSetup() {
    }

    public String getAllowShelfLifeExpirationEntry() {
        return allowShelfLifeExpirationEntry;
    }

    public void setAllowShelfLifeExpirationEntry(String allowShelfLifeExpirationEntry) {
        this.allowShelfLifeExpirationEntry = allowShelfLifeExpirationEntry;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getCommentsAttachmentGrp() {
        return commentsAttachmentGrp;
    }

    public void setCommentsAttachmentGrp(Long commentsAttachmentGrp) {
        this.commentsAttachmentGrp = commentsAttachmentGrp;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public String getLocateCodeValidate() {
        return locateCodeValidate;
    }

    public void setLocateCodeValidate(String locateCodeValidate) {
        this.locateCodeValidate = locateCodeValidate;
    }

    public String getReqToolNum() {
        return reqToolNum;
    }

    public void setReqToolNum(String reqToolNum) {
        this.reqToolNum = reqToolNum;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public String getToolNumValidate() {
        return toolNumValidate;
    }

    public void setToolNumValidate(String toolNumValidate) {
        this.toolNumValidate = toolNumValidate;
    }

    public Long getImSetupPk() {
        return imSetupPk;
    }

    public void setImSetupPk(Long imSetupPk) {
        this.imSetupPk = imSetupPk;
    }

    public void setMatlOverConsNotifTemplate(String matlOverConsNotifTemplate) {
        this.matlOverConsNotifTemplate = matlOverConsNotifTemplate;
    }

    public String getMatlOverConsNotifTemplate() {
        return matlOverConsNotifTemplate;
    }

    public String getAutoGenLabel() {
        return autoGenLabel;
    }

    public void setAutoGenLabel(String autoGenLabel) {
        this.autoGenLabel = autoGenLabel;
    }

    public String getMatlAllocProjectValidate() {
        return matlAllocProjectValidate;
    }

    public void setMatlAllocProjectValidate(String matlAllocProjectValidate) {
        this.matlAllocProjectValidate = matlAllocProjectValidate;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public String getStockRoomLocationValidate() {
        return stockRoomLocationValidate;
    }

    public void setStockRoomLocationValidate(String stockRoomLocationValidate) {
        this.stockRoomLocationValidate = stockRoomLocationValidate;
    }
}