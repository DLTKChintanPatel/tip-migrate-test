// LINT_TAG D087A44D12AB1F05BE159451417B009A9A890B977849269FF57900873B7775FB
package com.tiptech.tipqaservices.dto.migration;

public class MigrationAttachmentDTO {
    String moduleType;
    private long attachmentGrp;
    private long critAttachPk;
    private long atSn;
    private long atRev;
    private String filename;
    private String storeFile;
    private String businessUnit;
    private String storeDoc;
    private Long dmsn;
    private String proprietary;
    private String dmsnBusinessUnit;
    private String docRev;
    private String docViewed;
    private int index;
    private Long page;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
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
}
