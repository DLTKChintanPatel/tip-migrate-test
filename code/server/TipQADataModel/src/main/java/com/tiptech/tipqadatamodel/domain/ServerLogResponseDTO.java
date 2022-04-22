// LINT_TAG 8B82166275C63A25F12C1E7042E066552BBB3D356636BB0E9D450BDBAB2FA9B0
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ServerLogResponseDTO extends BaseDTO {

    private String logMsg;
    private long msgId;

    public String getLogMsg() {
        return logMsg;
    }

    public void setLogMsg(String logMsg) {
        this.logMsg = logMsg;
    }

    public long getMsgId() {
        return msgId;
    }

    public void setMsgId(long msgId) {
        this.msgId = msgId;
    }

}
