// LINT_TAG F5FC38072FCF0494384D659BB6CA003717ED39D594E165E245E89EDA0DBFA697
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.interfaces.CritAttach;
import java.sql.Blob;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "FME_CRIT_ATTACH")
public class FmeCritAttach extends DomainBase implements CritAttach {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "FME_CRIT_ATTACH_PK")
    private long fmeCritAttachPk;
    @Column(name = "AT_SN", nullable = false)
    private long atSn;
    @Column(name = "AT_REV", nullable = false)
    private long atRev;
    @Column(name = "FILENAME", length = 255)
    private String filename;
    @Column(name = "STORE_FILE", nullable = false, length = 1)
    private String storeFile;
    @Lob
    @Column(name = "ATTACHMENT")
    private Blob attachment;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "STORE_DOC", nullable = false, length = 1)
    private String storeDoc;
    @Column(name = "DMSN")
    private Long dmsn;
    @Column(name = "PROPRIETARY", nullable = false, length = 1)
    private String proprietary;
    @Column(name = "DMSN_BUSINESS_UNIT", length = 3)
    private String dmsnBusinessUnit;
    @Column(name = "DOC_REV", length = 5)
    private String docRev;
    @Column(name = "DOC_VIEWED", nullable = false, length = 1)
    private String docViewed;
    @Column(name = "PAGE")
    private Long page;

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
        return page;
    }

    @Override
    public void setPage(Long page) {
        this.page = page;
    }
}