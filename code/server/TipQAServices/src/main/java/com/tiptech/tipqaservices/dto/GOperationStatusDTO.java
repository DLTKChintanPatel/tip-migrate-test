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
