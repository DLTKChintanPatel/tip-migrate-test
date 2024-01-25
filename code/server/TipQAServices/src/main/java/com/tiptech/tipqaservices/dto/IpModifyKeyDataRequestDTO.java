// LINT_TAG E6F1E5F4A806821326E789DE169175D98DF3AA0AB59A0A1974903BB95FE9CB37
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import java.util.List;

public class IpModifyKeyDataRequestDTO extends RequestDTO {

    private List<SerialDTO> serialNums;

    public IpModifyKeyDataRequestDTO() {
    }


    public List<SerialDTO> getSerialNums() {
        return serialNums;
    }

    public void setSerialNums(List<SerialDTO> serialNums) {
        this.serialNums = serialNums;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if (serialNums == null || serialNums.isEmpty()) {
            message = addMessage(message, "\nSerialNums : ");
            message.append(serialNums);
        }
        return message;
    }
}
