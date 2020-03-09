// LINT_TAG 74ECD9D447047FFD148FDA772332754CA4747EB658A93FD9A2F0D8C3EC17BB15
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes.DELTEK_SOAP_RESPONSE_MSG_SEVERITY;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.Message;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.MethodResponse;
import java.util.List;

public class TipcpintfxsServiceClientBaseResponseDTO {
    private DELTEK_SOAP_RESPONSE_MSG_SEVERITY severity;
    private String message;

    public TipcpintfxsServiceClientBaseResponseDTO() {
        setDefaultStatus();
    }
    
    public TipcpintfxsServiceClientBaseResponseDTO(MethodResponse methodResponse) {
        if(methodResponse != null) {
            setSeverityByInt(methodResponse.getSeverity());
            setMessageFromList(methodResponse.getMessage());
        } else {
            setDefaultStatus();
        }
    }
    
    public void setDefaultStatus() {
        this.severity = DELTEK_SOAP_RESPONSE_MSG_SEVERITY.ERROR;
        this.message = "No response";
    }
    
    public DELTEK_SOAP_RESPONSE_MSG_SEVERITY getSeverity() {
        return severity;
    }

    public void setSeverity(DELTEK_SOAP_RESPONSE_MSG_SEVERITY severity) {
        this.severity = severity;
    }
    
    public void setSeverityByInt(int sev) {
        if(sev == 0) {
            this.severity = DELTEK_SOAP_RESPONSE_MSG_SEVERITY.SUCCESS;
        } else if(sev <3) {
            this.severity = DELTEK_SOAP_RESPONSE_MSG_SEVERITY.WARNING;
        } else {
            this.severity = DELTEK_SOAP_RESPONSE_MSG_SEVERITY.ERROR;
        }
    }
    
    public void setMessageFromList(List<Message> messageList) {
        StringBuilder sb = new StringBuilder();
        if(messageList != null) {
            for(Message msg: messageList) {
                if(msg != null && msg.getMsgText() != null) {
                    sb.append(msg.getMsgText()).append("\n");
                }
            }
        }
        this.message = sb.toString();
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
}
