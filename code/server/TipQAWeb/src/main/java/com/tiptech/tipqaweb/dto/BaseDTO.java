package com.tiptech.tipqaweb.dto;

public class BaseDTO {
    String message;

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
