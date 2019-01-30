// LINT_TAG F3F8166DD177AD314860078F7E66107F8F4B6E92205F4E75B67F65B8545EC291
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
