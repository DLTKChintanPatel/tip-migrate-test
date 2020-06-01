// LINT_TAG C5B1C60E5063272C9FFF1D15FAFDE6445499031B84107BDBA11C0BA963247196
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

public class ConversionFileRequestDTO extends RequestDTO {

    private String filePath;

    public ConversionFileRequestDTO() {
    }

    public String getFilePath() {
        return filePath;
    }

    public void setFilePath(String filePath) {
        this.filePath = filePath;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getFilePath())) {
            message = addMessage(message, "\nFile Path : ");
            message.append(getFilePath());
        }
        return message;
    }
}
