// LINT_TAG 275B86A191B31FE6C10741EEA4918A776EF4702CF5496E8844D6C51B595D9636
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
