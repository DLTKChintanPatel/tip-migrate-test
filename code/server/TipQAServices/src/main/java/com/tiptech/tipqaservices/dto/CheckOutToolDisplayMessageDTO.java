/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class CheckOutToolDisplayMessageDTO {
    private String toolNum;
    private String message;

    public CheckOutToolDisplayMessageDTO(String toolNum, String message) {
        this.toolNum = toolNum;
        this.message = message;
    }
    
    

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    
}
