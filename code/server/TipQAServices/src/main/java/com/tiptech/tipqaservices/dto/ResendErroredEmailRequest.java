// LINT_TAG E7D1C523C8F27973E21505DEA6D1149ADB387406BA6C02446A0726C424DCE864
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ResendErroredEmailRequest extends BaseRequestDTO {
    
    private long msgId;

    public long getMsgId() {
        return msgId;
    }

    public void setMsgId(long msgId) {
        this.msgId = msgId;
    }
}
