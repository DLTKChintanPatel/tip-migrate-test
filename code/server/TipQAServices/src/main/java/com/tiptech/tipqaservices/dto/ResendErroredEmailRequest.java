// LINT_TAG BA86F4C57BC8A95DF5A154A449C2EF09A44EDEF0DE3B7E8082B57E1639C667E9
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
