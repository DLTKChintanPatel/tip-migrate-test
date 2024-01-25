// LINT_TAG FBF6D42C0CF1F2A637FCA07C1D52B056B0B8D08E5C5A338DA4CA4BE8C8724F48
package com.tiptech.tipqadatamodel.dto;

public class CaTypeStdLnRelDTO {

    private long caTypeStdLnRelPk;
    private String caType;
    private String messagenum;
    private Long standMessMtsn;
    private String businessUnit;
    private String origBusinessUnit;
    private long attachmentGrp;
    private long attachmentGrpTemplate;
   
    public long getCaTypeStdLnRelPk() {
        return this.caTypeStdLnRelPk;
    }
    
    public void setCaTypeStdLnRelPk(long caTypeStdLnRelPk) {
        this.caTypeStdLnRelPk = caTypeStdLnRelPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getMessagenum() {
        return this.messagenum;
    }
    
    public void setMessagenum(String messagenum) {
        this.messagenum = messagenum;
    }

    public Long getStandMessMtsn() {
        return standMessMtsn;
    }

    public void setStandMessMtsn(Long standMessMtsn) {
        this.standMessMtsn = standMessMtsn;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getOrigBusinessUnit() {
        return this.origBusinessUnit;
    }
    
    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }

    @Override
    public String toString() {
        return "CaTypeStdLnRelDTO{" + "caTypeStdLnRelPk=" + caTypeStdLnRelPk + ", caType=" + caType + ", messagenum=" + messagenum + ", standMessMtsn=" + standMessMtsn + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + ", attachmentGrp=" + attachmentGrp + ", attachmentGrpTemplate=" + attachmentGrpTemplate + '}';
    }
    
    
}


