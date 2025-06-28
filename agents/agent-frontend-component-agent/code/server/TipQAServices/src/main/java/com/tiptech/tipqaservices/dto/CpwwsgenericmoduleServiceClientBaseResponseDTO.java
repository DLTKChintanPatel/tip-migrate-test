// LINT_TAG C401BA5C5AFBF676CB96F7A6BB3EDB9942B351432CE58B0098EF7ABFF0E0AF86
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.DELTEK_SOAP_RESPONSE_MSG_SEVERITY;
import com.tiptech.tipqaservices.deltek.cpwwsgenericmoduleservice.Message;
import com.tiptech.tipqaservices.deltek.cpwwsgenericmoduleservice.MethodResponse;
import java.util.List;

public class CpwwsgenericmoduleServiceClientBaseResponseDTO extends BaseDTO {
    private DELTEK_SOAP_RESPONSE_MSG_SEVERITY severity;
    private Boolean success;
    private String soapMethodRequest;
    private String soapMethodResponse;

    public CpwwsgenericmoduleServiceClientBaseResponseDTO() {
        setDefaultStatus();
    }
    
    public CpwwsgenericmoduleServiceClientBaseResponseDTO(MethodResponse methodResponse) {
        if(methodResponse != null) {
            setSeverityByInt(methodResponse.getSeverity());
            setMessageFromList(methodResponse.getMessage());
        } else {
            setDefaultStatus();
        }
    }
    
    public void setDefaultStatus() {
        this.severity = DELTEK_SOAP_RESPONSE_MSG_SEVERITY.ERROR;
        this.setMessage("No response");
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
        this.setMessage(sb.toString());
    }

    public Boolean getSuccess() { return success; }

    public void setSuccess(Boolean success) { this.success = success; }

    public String getSoapMethodRequest() { return soapMethodRequest; }

    public void setSoapMethodRequest(String soapMethodRequest) { this.soapMethodRequest = soapMethodRequest; }

    public String getSoapMethodResponse() { return soapMethodResponse; }

    public void setSoapMethodResponse(String soapMethodResponse) { this.soapMethodResponse = soapMethodResponse; }
}
