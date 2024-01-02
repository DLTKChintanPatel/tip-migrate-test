// LINT_TAG A14CB0D0518E0306C2F8C2155F40397C624707F2FAEE05EF86591B27AF349210
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;

/**
 * @author rjw
 */
public class AttachmentResponseDTO extends BaseDTO {
    private long attachmentGrp;
    private long critAttachPk;
    private long atSn;
    private long atRev;
    private String filename;
    private String storeFile;
    private byte[] attachment;
    private String businessUnit;
    private String storeDoc;
    private Long dmsn;
    private String proprietary;
    private String dmsnBusinessUnit;
    private String docRev;
    private String docViewed;
    private int index;
    private Long page;
    private String rStatus;

    public long getAttachmentGrp() {
        return this.attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getCritAttachPk() {
        return critAttachPk;
    }

    public void setCritAttachPk(long critAttachPk) {
        this.critAttachPk = critAttachPk;
    }

    public void setCritAttachPk(BigDecimal critAttachPk) {
        this.critAttachPk = critAttachPk.longValue();
    }

    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public void setAtSn(BigDecimal atSn) {
        this.atSn = atSn.longValue();
    }

    public long getAtRev() {
        return atRev;
    }

    public void setAtRev(long atRev) {
        this.atRev = atRev;
    }

    public void setAtRev(BigDecimal atRev) {
        this.atRev = atRev.longValue();
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getStoreFile() {
        return storeFile;
    }

    public void setStoreFile(String storeFile) {
        this.storeFile = storeFile;
    }

    public byte[] getAttachment() {
        return attachment;
    }

    public void setAttachment(byte[] attachment) {
        this.attachment = attachment;
    }

    public void setAttachment(Blob attachment) throws SQLException {
        if (attachment == null || attachment.length() == 0) {
            this.attachment = null;
        } else {
            this.attachment = attachment.getBytes(1, (int) attachment.length());
        }
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStoreDoc() {
        return storeDoc;
    }

    public void setStoreDoc(String storeDoc) {
        this.storeDoc = storeDoc;
    }

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public void setDmsn(BigDecimal dmsn) {
        if (dmsn != null) {
            this.dmsn = dmsn.longValue();
        } else {
            this.dmsn = null;
        }
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getDmsnBusinessUnit() {
        return dmsnBusinessUnit;
    }

    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDocViewed() {
        return docViewed;
    }

    public void setDocViewed(String docViewed) {
        this.docViewed = docViewed;
    }

    public int getIndex() {
        return index;
    }

    public void setIndex(int index) {
        this.index = index;
    }

    public Long getPage() {
        return page;
    }

    public void setPage(Long page) {
        this.page = page;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    @Override
    public String toString() {
        return "AttachmentResponseDTO{" + "attachmentGrp=" + attachmentGrp + ", critAttachPk=" + critAttachPk + ", atSn=" + atSn + ", atRev=" + atRev + ", filename=" + filename + ", storeFile=" + storeFile + ", attachment=" + attachment + ", businessUnit=" + businessUnit + ", storeDoc=" + storeDoc + ", dmsn=" + dmsn + ", proprietary=" + proprietary + ", dmsnBusinessUnit=" + dmsnBusinessUnit + ", docRev=" + docRev + ", docViewed=" + docViewed + '}';
    }
}
