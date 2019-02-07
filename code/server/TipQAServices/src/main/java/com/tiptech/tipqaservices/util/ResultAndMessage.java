/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

/**
 *
 * @author lgh
 * A simple class to return a boolean result and a message.
 */
public class ResultAndMessage {
    public boolean isSuccessful;
    public String message;
    
    public ResultAndMessage() {
        isSuccessful = true;
        message = "";
    }

    public boolean isIsSuccessful() {
        return isSuccessful;
    }

    public void setIsSuccessful(boolean isSuccessful) {
        this.isSuccessful = isSuccessful;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    @Override
    public String toString() {
        return "ResultAndMessage{" + "isSuccessful=" + isSuccessful + ", message=" + message + '}';
    }
    
}
