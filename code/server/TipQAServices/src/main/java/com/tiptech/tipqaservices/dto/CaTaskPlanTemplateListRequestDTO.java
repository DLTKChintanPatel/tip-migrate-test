// LINT_TAG 3792CBCB5203A46ABAC77D7D4C173D96656646FDE8F128123A98A317F694C78F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class CaTaskPlanTemplateListRequestDTO extends BaseRequestDTO {

    private String templateName;
    private String templateDesc;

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
}
