// LINT_TAG 3BE77D452C36EF4710E81371A01F7018994B3251FFFAF462D2E6C0B8C03BA5D3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class CommCodeLoginIdRelationListRequestDTO extends BaseRequestDTO{
    private String commRefNum;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    @Override
    public boolean validate() throws Exception {
        boolean isValid = super.validate();
        if (isValid && this.getCommRefNum() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nCommodity Code : " + getCommRefNum();
            throw new IllegalArgumentException(message);
        }
        isValid = true;
        return isValid;
    }
    
    
}
