/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class ValidateCommodityRequestDTO extends BaseRequestDTO {
 
    private String commRefNum;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
    
    @Override
		public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getCommRefNum() == null) {
            String message = "Validate Commodity request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nComm Ref Num : " + getCommRefNum();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
