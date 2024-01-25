// LINT_TAG 8F13A6C93814147111688460D24A01CD171EF97AEA56F2AC4C60B5F3014706F6
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.interfaces.CritAttach;

import java.sql.Blob;

public class CmCritAttach extends DomainBase implements CritAttach {
    private long cmCritAttachPk;
    private long atSn;
    private long atRev;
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
    private Long page;

    public CmCritAttach(long cmCritAttachPk, long atSn, long atRev, String storeFile, String businessUnit, String storeDoc, String proprietary, String docViewed) {
        this.cmCritAttachPk = cmCritAttachPk;
        this.atSn = atSn;
        this.atRev = atRev;
        this.storeFile = storeFile;
        this.businessUnit = businessUnit;
        this.storeDoc = storeDoc;
        this.proprietary = proprietary;
        this.docViewed = docViewed;
    }

    public CmCritAttach(long cmCritAttachPk, long atSn, long atRev, String filename, String storeFile, Blob attachment, String businessUnit, String storeDoc, Long dmsn, String proprietary, String dmsnBusinessUnit, String docRev, String docViewed) {
        this.cmCritAttachPk = cmCritAttachPk;
        this.atSn = atSn;
        this.atRev = atRev;
        this.filename = filename;
        this.storeFile = storeFile;
        this.attachment = attachment;
        this.businessUnit = businessUnit;
        this.storeDoc = storeDoc;
        this.dmsn = dmsn;
        this.proprietary = proprietary;
        this.dmsnBusinessUnit = dmsnBusinessUnit;
        this.docRev = docRev;
        this.docViewed = docViewed;
    }

    public long getCmCritAttachPk() {
        return cmCritAttachPk;
    }

    public void setCmCritAttachPk(long cmCritAttachPk) {
        this.cmCritAttachPk = cmCritAttachPk;
    }

    @Override
    public long getAtSn() {
        return atSn;
    }

    @Override
    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    @Override
    public long getAtRev() {
        return atRev;
    }

    @Override
    public void setAtRev(long atRev) {
        this.atRev = atRev;
    }

    @Override
    public String getFilename() {
        return filename;
    }

    @Override
    public void setFilename(String filename) {
        this.filename = filename;
    }

    @Override
    public String getStoreFile() {
        return storeFile;
    }

    @Override
    public void setStoreFile(String storeFile) {
        this.storeFile = storeFile;
    }

    @Override
    public Blob getAttachment() {
        return attachment;
    }

    @Override
    public void setAttachment(Blob attachment) {
        this.attachment = attachment;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public String getStoreDoc() {
        return storeDoc;
    }

    @Override
    public void setStoreDoc(String storeDoc) {
        this.storeDoc = storeDoc;
    }

    @Override
    public Long getDmsn() {
        return dmsn;
    }

    @Override
    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    @Override
    public String getProprietary() {
        return proprietary;
    }

    @Override
    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    @Override
    public String getDmsnBusinessUnit() {
        return dmsnBusinessUnit;
    }

    @Override
    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    @Override
    public String getDocRev() {
    return docRev;
    }

    @Override
    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    @Override
    public String getDocViewed() {
        return docViewed;
    }

    @Override
    public void setDocViewed(String docViewed) {
        this.docViewed = docViewed;
    }

    @Override
    public Long getPage() {
        return page;
    }

    @Override
    public void setPage(Long page) {
        this.page = page;
    }

    public long getPk() {
        return cmCritAttachPk;
    }


}
