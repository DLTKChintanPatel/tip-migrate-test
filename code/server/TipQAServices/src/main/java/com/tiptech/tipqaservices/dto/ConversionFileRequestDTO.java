// LINT_TAG D397CD2571C0A11D15541D567B175148BE69A389132674BDC184E3407BE9491D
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
