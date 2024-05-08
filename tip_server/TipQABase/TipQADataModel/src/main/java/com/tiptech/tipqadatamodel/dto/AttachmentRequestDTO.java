package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rjw
 */
public class AttachmentRequestDTO implements Cloneable {
    private String moduleType;
    private String rStatus;
    private String businessUnit;
    private long atSn;
    private long atRev;
    private long attachmentGrp;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    
    public AttachmentRequestDTO clone() {
        AttachmentRequestDTO clone = new AttachmentRequestDTO();
        clone.setAtRev(this.getAtRev());
        clone.setAtSn(this.getAtSn());
        clone.setAttachmentGrp(this.getAttachmentGrp());
        clone.setBusinessUnit(this.getBusinessUnit());
        clone.setModuleType(this.getModuleType());
        clone.setrStatus(this.getrStatus());
        return clone;
    }
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n moduleType : ")
                .append(this.moduleType)
                .append("/n rStatus : ")
                .append(this.rStatus)
                .append("/n businessUnit : ")
                .append(this.businessUnit)
                .append("/n atSn : ")
                .append(this.atSn)
                .append("/n atRev : ")
                .append(this.atRev)
                .append("/n attachmentGrp : ")
                .append(this.attachmentGrp);
        
            return strBu.toString(); 
    }
}
