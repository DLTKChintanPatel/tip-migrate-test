// LINT_TAG 55A7CA46CCA6C804635EAE411A3BA5B458C3C736EABB9960256B1F5F048D9FCD
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeTaskPlanTemplateListRequestDTO extends BaseRequestDTO {
    private String templateName;
    private String templateDesc;
    private String appliesToFME;
    @JsonProperty("RStatus")
    private String RStatus;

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

    public String getAppliesToFME() {
        return appliesToFME;
    }

    public void setAppliesToFME(String appliesToFME) {
        this.appliesToFME = appliesToFME;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}
