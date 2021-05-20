// LINT_TAG 4C07F01B6A2E6F9A2226B4E8B16427EA5AF81EE9E41BEA25AD69EB0295D2F385
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.interfaces.CritAttach;
import java.sql.Blob;

public class FmeCritAttach extends DomainBase implements CritAttach {
    private long fmeCritAttachPk;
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

    public FmeCritAttach() {
    }

    public FmeCritAttach(long fmeCritAttachPk, long atSn, long atRev, String storeFile, String businessUnit, String storeDoc, String proprietary, String docViewed) {
        this.fmeCritAttachPk = fmeCritAttachPk;
        this.atSn = atSn;
        this.atRev = atRev;
        this.storeFile = storeFile;
        this.businessUnit = businessUnit;
        this.storeDoc = storeDoc;
        this.proprietary = proprietary;
        this.docViewed = docViewed;
    }

    public FmeCritAttach(long fmeCritAttachPk, long atSn, long atRev, String filename, String storeFile, Blob attachment, String businessUnit, String storeDoc, Long dmsn, String proprietary, String dmsnBusinessUnit, String docRev, String docViewed) {
        this.fmeCritAttachPk = fmeCritAttachPk;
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

    public long getPk() {
        return fmeCritAttachPk;
    }

    public long getFmeCritAttachPk() {
        return fmeCritAttachPk;
    }

    public void setFmeCritAttachPk(long fmeCritAttachPk) {
        this.fmeCritAttachPk = fmeCritAttachPk;
    }

    public long getAtSn() {
        return this.atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public long getAtRev() {
        return this.atRev;
    }

    public void setAtRev(long atRev) {
        this.atRev = atRev;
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

    @Override
    public Long getPage() {
        return null;
    }

    @Override
    public void setPage(Long page) {

    }
}