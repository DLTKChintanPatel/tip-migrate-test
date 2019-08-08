// LINT_TAG 635BCF2A4FBE42A2D747392064F5DFCCDC9A2E189E675003A5CEE69F7D3BFC10
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SaveNotificationTemplateDTO extends BaseRequestDTO {
    public GNotificationTemplate template;
    
    private String content;
    private boolean contentEdited;
    
    public String recordType;
    public String moduleType;

    public GNotificationTemplate getTemplate() {
        return template;
    }

    public void setTemplate(GNotificationTemplate template) {
        this.template = template;
    }

    public String getRecordType() {
        return recordType;
    }

    public void setRecordType(String recordType) {
        this.recordType = recordType;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public boolean isContentEdited() {
        return contentEdited;
    }

    public void setContentEdited(boolean contentEdited) {
        this.contentEdited = contentEdited;
    }
    
}
