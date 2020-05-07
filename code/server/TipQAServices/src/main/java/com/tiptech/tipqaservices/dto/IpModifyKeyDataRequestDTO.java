// LINT_TAG 210A0D877234870E128E0F4EBDEE848E81582BF65E214221257D7A4431311FFA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;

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
