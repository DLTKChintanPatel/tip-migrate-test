// LINT_TAG 44B2A7FB99C832A5F4BEA55F172B2CDA2DC7B52337B97902E8E9533BB994F6B4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

/**
 *
 * @author tab
 */
public class ApplyDMTemplateRequestDTO {
    private String moduleType;
    private String loginId;
    private String businessUnit;
    private String dmsnBusinessUnit;
    private String filename;
    private long dmsn;
    private String docRev;
    private String proprietary;
    private long attachmentGrp;
    private boolean reuseAttachGrp;
    private boolean dmTemplate;

    public ApplyDMTemplateRequestDTO() {
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDmsnBusinessUnit() {
        return dmsnBusinessUnit;
    }

    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }
    
    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public boolean isReuseAttachGrp() {
        return reuseAttachGrp;
    }

    public void setReuseAttachGrp(boolean reuseAttachGrp) {
        this.reuseAttachGrp = reuseAttachGrp;
    }

    public boolean isDmTemplate() {
        return dmTemplate;
    }

    public void setDmTemplate(boolean dmTemplate) {
        this.dmTemplate = dmTemplate;
    }
    
    public boolean validate() {
        return !(StringHelper.isNullorEmpty(this.getLoginId()) ||
                 StringHelper.isNullorEmpty(this.getBusinessUnit()) ||
                 StringHelper.isNullorEmpty(this.getDmsnBusinessUnit()) ||
                 StringHelper.isNullorEmpty(this.getModuleType()) ||
                 StringHelper.isNullorEmpty(this.getFilename()));
    }

}
