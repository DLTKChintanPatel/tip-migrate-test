// LINT_TAG 92DEF25D075836C6463BD8E14E6118B95A75F2996E75274422B5B6B70EF271AE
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
