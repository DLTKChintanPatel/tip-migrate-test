// LINT_TAG DBA04711E4A99EBA7263A127FA31230CFDD9307A0B90A9B4165EE63174D12685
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
