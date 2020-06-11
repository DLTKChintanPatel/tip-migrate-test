// LINT_TAG E36528966E61219AF4D7CBEA1D5A54CF534F7A44FA364FCA65731B368F381FFB
package com.tiptech.tipqadatamodel.domain;

import java.sql.Blob;

public class SrAttachments  extends DomainBase {
    private long srAttachmentsPk;
    private long atSn;
    private long attachmentGrp;
    private String RStatus;
    private String filename;
    private String storeFile;
    private Blob attachment;
    private String businessUnit;
    private String storeDoc;
    private Long dmsn;
    private String proprietary;
    private String dmsnBusinessUnit;
    private String docRev;
    private String docViewed;

    public SrAttachments() {
    }

    public long getSrAttachmentsPk() {
        return this.srAttachmentsPk;
    }

    public void setSrAttachmentsPk(long srAttachmentsPk) {
        this.srAttachmentsPk = srAttachmentsPk;
    }

    public long getAtSn() {
        return this.atSn;
    }

    public void setAtSn(long atSn){
        this.atSn = atSn;
    }

    public long getAttachmentGrp() {
        return this.attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getRStatus() {
        return this.RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getFilename() {
        return this.filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getStoreFile() {
        return this.storeFile;
    }

    public void setStoreFile(String storeFile) {
        this.storeFile = storeFile;
    }

    public Blob getAttachment() {
        return this.attachment;
    }

    public void setAttachment(Blob attachment) {
        this.attachment = attachment;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStoreDoc() {
        return this.storeDoc;
    }

    public void setStoreDoc(String storeDoc) {
        this.storeDoc = storeDoc;
    }

    public Long getDmsn() {
        return this.dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public String getProprietary() {
        return this.proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getDmsnBusinessUnit() {
        return this.dmsnBusinessUnit;
    }

    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    public String getDocRev() {
        return this.docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDocViewed() {
        return this.docViewed;
    }

    public void setDocViewed(String docViewed) {
        this.docViewed = docViewed;
    }
}


