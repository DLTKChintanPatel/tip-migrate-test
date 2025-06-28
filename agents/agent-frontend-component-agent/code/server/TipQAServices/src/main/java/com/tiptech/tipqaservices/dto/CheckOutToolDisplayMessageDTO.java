// LINT_TAG 5F86E59D3EEEFECCE5E2B214348DE122E0560F27225517276BA32CD41D608F4A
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
