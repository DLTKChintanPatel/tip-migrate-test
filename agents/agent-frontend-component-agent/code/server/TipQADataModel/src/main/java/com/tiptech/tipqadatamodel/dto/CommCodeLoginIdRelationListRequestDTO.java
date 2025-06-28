// LINT_TAG 7FCB5E641D57981EED3BC1AF58518CEE81D873959F3609F5E356FFA2F855A286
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
