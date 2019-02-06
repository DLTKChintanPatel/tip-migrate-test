// LINT_TAG 4D9685AB2B3D28E5312A67EAC639CF54A0E2D4E7654D3E5BB41A49176D4CC5F8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

public class GOperationStatusDTO {
    
    private String statusCode;
    private String statusCodeDesc;

    public String getStatusCode() {
        return statusCode;
    }

    public void setStatusCode(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusCodeDesc() {
        return statusCodeDesc;
    }

    public void setStatusCodeDesc(String statusCodeDesc) {
        this.statusCodeDesc = statusCodeDesc;
    }

    @Override
    public String toString() {
        return "GOperationStatusDTO{" + "statusCode=" + statusCode + ", statusCodeDesc=" + statusCodeDesc + '}';
    }
    
    
}
