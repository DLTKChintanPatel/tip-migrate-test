package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.enums.UpdateKind;

/**
 *
 * @author rjw
 */
public class AttachmentUpdateRequestDTO extends AttachmentRequestDTO {
    private UpdateKind updateKind;
    private long critAttachPk;
    private String filename;
    private String storeFile;
    private byte[] attachment;
    private String storeDoc;
    private Long dmsn;
    private String proprietary;
    private String dmsnBusinessUnit;
    private String docRev;
    private String docViewed;
    private boolean reuseAttachGrp;

    public UpdateKind getUpdateKind() {
        return updateKind;
    }

    public void setUpdateKind(UpdateKind updateKind) {
        this.updateKind = updateKind;
    }
    public long getCritAttachPk() {
        return critAttachPk;
    }

    public void setCritAttachPk(long critAttachPk) {
        this.critAttachPk = critAttachPk;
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

//    public void setAttachment(Blob attachment) throws SQLException {
//        if (attachment.length() == 0 ) {
//            this.attachment = null;
//        } else  {
//            this.attachment = attachment.getBytes(1, (int)attachment.length());
//        }
//    }
    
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

//    public void setDmsn(BigDecimal dmsn){
//        this.dmsn = dmsn.longValue();
//    }
    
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

    public boolean getReuseAttachGrp() {
        return reuseAttachGrp;
    }
    
    public void setReuseAttachGrp(boolean reuseAttachGrp) {
        this.reuseAttachGrp = reuseAttachGrp;
    }    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n updateKind : ")
                .append(this.updateKind)
                .append("/n critAttachPk : ")
                .append(this.critAttachPk)
                .append("/n filename : ")
                .append(this.filename)
                .append("/n storeFile : ")
                .append(this.storeFile)
                .append("/n attachment : ")
                .append(this.attachment)
                .append("/n storeDoc : ")
                .append(this.storeDoc)
                .append("/n dmsn : ")
                .append(this.dmsn)
                .append("/n proprietary : ")
                .append(this.proprietary)
                .append("/n dmsnBusinessUnit : ")
                .append(this.dmsnBusinessUnit)
                .append("/n docRev : ")
                .append(this.docRev)
                .append("/n docViewed : ")
                .append(this.docViewed);

            return strBu.toString(); 
    }
}
