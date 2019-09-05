// LINT_TAG 35E98910C9213F982CC19526626A49988B27CAB601C8BEDB6C4D2FD06BB48007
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
