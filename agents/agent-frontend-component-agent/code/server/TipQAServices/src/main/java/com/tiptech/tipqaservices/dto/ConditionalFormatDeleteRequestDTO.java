// LINT_TAG B50CF8DD53699FB51EE51DD8BAD97C5E56E64A9D54B7F5E45BDE8D9926F1238E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;
/**
 *
 * @author Paul
 */
public class ConditionalFormatDeleteRequestDTO extends RequestDTO {
    private String formatName;
    private String moduleType;
    
    public ConditionalFormatDeleteRequestDTO() {}

    public String getFormatName() {
        return formatName;
    }

    public void setFormatName(String formatName) {
        this.formatName = formatName;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(formatName)) {
            message = addMessage(message, "\nFormat Name : ");
            message.append(formatName);
        }
        if(StringUtils.isEmpty(moduleType)) {
            message = addMessage(message, "\nModule Type : ");
            message.append(moduleType);
        }
        return message;
    }
    
}
