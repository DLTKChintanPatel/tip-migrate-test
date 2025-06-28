// LINT_TAG BC685F1E8AF52CC3AED9F56C4061890A19995F7B9B73ED197B100D19C54096B1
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
