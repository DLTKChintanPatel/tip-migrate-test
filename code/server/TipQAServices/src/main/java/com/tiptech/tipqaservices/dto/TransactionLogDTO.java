// LINT_TAG 7A5D5B2A95DE9876BFAE9AC2695709362C2F185F58D93FAA83A21F7F80090832
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author mob
 */
public class TransactionLogDTO {
    //for debugging only, will be removed!
    
    private String request;
    private String response;

    public String getRequest() {
        return request;
    }

    public void setRequest(String request) {
        this.request = request;
    }

    public String getResponse() {
        return response;
    }

    public void setResponse(String response) {
        this.response = response;
    }

    @Override
    public String toString() {
        return "TransactionLogDTO{" + "request=" + request + ", response=" + response + '}';
    }

}
