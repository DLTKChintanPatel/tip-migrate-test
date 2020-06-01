// LINT_TAG A9B9323BABA63C36552BE9F2BB64154305D2BD0BEE9E586EAD1BC2B69381936F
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
