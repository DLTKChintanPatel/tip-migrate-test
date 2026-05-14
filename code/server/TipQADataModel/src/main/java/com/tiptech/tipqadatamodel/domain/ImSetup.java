// LINT_TAG 91AE91DB60758D1E6539919BC3D41CE5712027480AE2342C1F728EDD51D3691D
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
@Table(name = "TCM_SETUP")
public class ImSetup extends DomainBase {

    @Column(name = "ALW_SHELF_LIFE_EXP_ENTRY", length = 1)
    private String allowShelfLifeExpirationEntry;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "COMMENTS_ATTACHMENT_GRP")
    private Long commentsAttachmentGrp;
    @Column(name = "COMMENTS_MTSN")
    private Long commentsMtsn;
    @Column(name = "LOCATE_CODE_VALIDATE", length = 1)
    private String locateCodeValidate;
    @Column(name = "REQ_TOOL_NUM", length = 1)
    private String reqToolNum;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "REVISED_BY", length = 8)
    private String revisedBy;
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @JsonSerialize(using = UTCDateSerializer.class)
    @Column(name = "REVISION_DATE", length = 8)
    private Date revisionDate;
    @Column(name = "TOOL_NUM_VALIDATE", length = 1)
    private String toolNumValidate;
    @Column(name = "MATL_OVER_CONS_NOTIF_TEMPLATE", length = 100)
    private String matlOverConsNotifTemplate;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_SETUP_PK")
    private Long imSetupPk;
    @Column(name = "AUTO_GEN_LABEL", nullable = false, length = 1)
    private String autoGenLabel;
    @Column(name = "MATL_ALLOC_PROJECT_VALIDATE", length = 1)
    private String matlAllocProjectValidate;
    @Column(name = "GTYPE", length = 4)
    private String gtype;
    @Column(name = "STOCK_ROOM", length = 2)
    private String stockRoom;
    @Column(name = "STOCK_ROOM_LOCATION", length = 25)
    private String stockRoomLocation;
    @Column(name = "STOCK_ROOM_LOCATION_VALIDATE", length = 1)
    private String stockRoomLocationValidate;
    @Column(name = "DEFAULT_TOTAL_QTY_TO_ALLOCATE", nullable = false, length = 1)
    private String defaultTotalQtyToAllocate;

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

    public String getDefaultTotalQtyToAllocate() { return defaultTotalQtyToAllocate; }

    public void setDefaultTotalQtyToAllocate(String defaultTotalQtyToAllocate) { this.defaultTotalQtyToAllocate = defaultTotalQtyToAllocate; }
}