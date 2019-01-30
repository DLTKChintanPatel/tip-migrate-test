// LINT_TAG 540BF1571A48593F7B481274B23AFED5C8398D06D1D5CA1C2072EC6EA6F15B28
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;

public class BaseDTO {
    String message;
    private MESSAGE_TYPE messageType;

    
    public MESSAGE_TYPE getMessageType() {
        if(messageType == null) {
            //TODO - Remove this block after setting the 
            //correct message type at all exception scenarios to ERROR
            this.messageType = MESSAGE_TYPE.ERROR;
        }
        return this.messageType;
    }
    
    public void setMessageType(MESSAGE_TYPE type) {
        this.messageType = type;
    }
    
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    public boolean validate() throws Exception {
        /**
         * TODO :
         * Consider an Interface instead of a base class
         * The variable message and the associated getters and setters 
         * makes sense for a Response DTO and not for a request DTO.
         */
        return true;
    }
    
}
