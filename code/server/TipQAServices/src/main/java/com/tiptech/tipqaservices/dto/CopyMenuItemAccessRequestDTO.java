// LINT_TAG 1E6C61C78A33F5CF2C84292520351E18B6221E93587055CF7D59B5687315EBFC
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class CopyMenuItemAccessRequestDTO extends RequestDTO {
    private String sourceGroup;
    private String targetGroup;
    private String sourceBusUnit;
    private String targetBusUnit;
    
    public CopyMenuItemAccessRequestDTO() {}

    public String getSourceGroup() {
        return sourceGroup;
    }

    public void setSourceGroup(String sourceGroup) {
        this.sourceGroup = sourceGroup;
    }

    public String getTargetGroup() {
        return targetGroup;
    }

    public void setTargetGroup(String targetGroup) {
        this.targetGroup = targetGroup;
    }

    public String getSourceBusUnit() {
        return sourceBusUnit;
    }

    public void setSourceBusUnit(String sourceBusUnit) {
        this.sourceBusUnit = sourceBusUnit;
    }

    public String getTargetBusUnit() {
        return targetBusUnit;
    }

    public void setTargetBusUnit(String targetBusUnit) {
        this.targetBusUnit = targetBusUnit;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getSourceBusUnit())) {
            message = addMessage(message, "\nSource Business Unit : ");
            message.append(getSourceBusUnit());
        }
        if(StringUtils.isEmpty(getSourceGroup())) {
            message = addMessage(message, "\nSource Security Group : ");
            message.append(getSourceGroup());
        }
        if(StringUtils.isEmpty(getTargetBusUnit())) {
            message = addMessage(message, "\nTarget Business Unit : ");
            message.append(getTargetBusUnit());
        }
        if(StringUtils.isEmpty(getTargetGroup())) {
            message = addMessage(message, "\nTarget Security Group : ");
            message.append(getTargetGroup());
        }
        return message;
    }
}
