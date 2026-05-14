// LINT_TAG 8AE2FA7D82E5D8074117EB582C2B27C459B3C12B8C9DC52940ECE0D6B861B278
package com.tiptech.tipqadatamodel.domain;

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
@Table(name = "TCM_CRIT_ATTACH")
public class TcmCritAttach extends DomainBase {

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
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_CRIT_ATTACH_PK")
    private long tcmCritAttachPk;
    @Column(name = "DOC_REV", length = 5)
    private String docRev;
    @Column(name = "DOC_VIEWED", nullable = false, length = 1)
    private String docViewed;
    @Column(name = "PAGE")
    private Long page;

    public TcmCritAttach() {
    }

    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public long getAtRev() {
        return atRev;
    }

    public void setAtRev(long atRev) {
        this.atRev = atRev;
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

    public Blob getAttachment() {
        return attachment;
    }

    public void setAttachment(Blob attachment) {
        this.attachment = attachment;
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

    public long getTcmCritAttachPk() {
        return tcmCritAttachPk;
    }

    public void setTcmCritAttachPk(long tcmCritAttachPk) {
        this.tcmCritAttachPk = tcmCritAttachPk;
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

    public Long getPage() {
        return page;
    }

    public void setPage(Long page) {
        this.page = page;
    }

}