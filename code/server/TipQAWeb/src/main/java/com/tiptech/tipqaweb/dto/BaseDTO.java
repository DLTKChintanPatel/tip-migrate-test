package com.tiptech.tipqaweb.dto;

import java.io.Serializable;

public class BaseDTO implements Serializable {
    String message;

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
}
