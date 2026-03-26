// LINT_TAG 9E8F813B85BF170C8BAD1B5A9F744E0605189E5B546677290BB6E3A43B0574C
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.enums.UpdateKind;

import java.io.InputStream;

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
    private transient InputStream attachmentStream;
    private long attachmentStreamSize;
    private String storeDoc;
    private String proprietary;
    private String docViewed;
    private boolean reuseAttachGrp;
    private String loginId;
    private Long page;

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

    public InputStream getAttachmentStream() {
        return attachmentStream;
    }

    public void setAttachmentStream(InputStream attachmentStream) {
        this.attachmentStream = attachmentStream;
    }

    public long getAttachmentStreamSize() {
        return attachmentStreamSize;
    }

    public void setAttachmentStreamSize(long attachmentStreamSize) {
        this.attachmentStreamSize = attachmentStreamSize;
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

//    public void setDmsn(BigDecimal dmsn){
//        this.dmsn = dmsn.longValue();
//    }
    
    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    @Override
    public Long getPage() {
        return page;
    }

    @Override
    public void setPage(Long page) {
        this.page = page;
    }

    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(super.toString())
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
                .append("/n proprietary : ")
                .append(this.proprietary)
                .append("/n docViewed : ")
                .append(this.docViewed);

            return (strBu.toString()); 
    }
}
