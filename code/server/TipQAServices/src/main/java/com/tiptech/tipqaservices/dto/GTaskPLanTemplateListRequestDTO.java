// LINT_TAG 972DB7F4FB5B53FD3AAB2BED9DEAC9D995FC03E6ED1BA2C5583FCB5A114A5B3D
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GTaskPLanTemplateListRequestDTO extends BaseRequestDTO {
    private String templateName;
    private String templateDesc;
    private String appliesToDM;
    private String appliesToAPQ;
    @JsonProperty("RStatus")
    private String RStatus;
    private String appliesToCM;

    public String getTemplateName() {
        return templateName;
    }

    public void setTemplateName(String templateName) {
        this.templateName = templateName;
    }

    public String getTemplateDesc() {
        return templateDesc;
    }

    public void setTemplateDesc(String templateDesc) {
        this.templateDesc = templateDesc;
    }

    public String getAppliesToDM() {
        return appliesToDM;
    }

    public void setAppliesToDM(String appliesToDM) {
        this.appliesToDM = appliesToDM;
    }

    public String getAppliesToAPQ() {
        return appliesToAPQ;
    }

    public void setAppliesToAPQ(String appliesToAPQ) {
        this.appliesToAPQ = appliesToAPQ;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getAppliesToCM() {
        return appliesToCM;
    }

    public void setAppliesToCM(String appliesToCM) {
        this.appliesToCM = appliesToCM;
    }
}
