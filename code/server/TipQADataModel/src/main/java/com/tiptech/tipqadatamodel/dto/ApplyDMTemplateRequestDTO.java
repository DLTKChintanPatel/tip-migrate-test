// LINT_TAG CB94190A61CE67D8BB43E05DA451F06DCA024A7768D1E34DB5EF47662BEE2009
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
    private Long page;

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

    public Long getPage() {
        return page;
    }

    public void setPage(Long page) {
        this.page = page;
    }

    public boolean validate() {
        return !(StringHelper.isNullorEmpty(this.getLoginId()) ||
                 StringHelper.isNullorEmpty(this.getBusinessUnit()) ||
                 StringHelper.isNullorEmpty(this.getDmsnBusinessUnit()) ||
                 StringHelper.isNullorEmpty(this.getModuleType()) ||
                 StringHelper.isNullorEmpty(this.getFilename()));
    }

}
