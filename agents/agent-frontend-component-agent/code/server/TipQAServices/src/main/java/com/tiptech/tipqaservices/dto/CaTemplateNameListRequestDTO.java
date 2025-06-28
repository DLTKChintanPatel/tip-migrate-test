// LINT_TAG C6AC3E6E8A55EDC8830F4197C89D240087941BA3E0C166E2FF20CC8331BBEAD9

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class CaTemplateNameListRequestDTO extends BaseRequestDTO{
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
