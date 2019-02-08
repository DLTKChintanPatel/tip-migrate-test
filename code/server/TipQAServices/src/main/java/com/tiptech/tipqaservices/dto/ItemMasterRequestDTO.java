// LINT_TAG 850F2081408FAF22ADBEA588134190FD0EE1F94631AABCC344D5F882B899D6F8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Paul
 */
public class ItemMasterRequestDTO {

    private String partNumber;
    private String businessUnit;

    public ItemMasterRequestDTO () {
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public boolean validate () {
        if ( this.getPartNumber() == null ) {
            String message = "Item Master expects a value for the following : \nReceived the values :\nPart Number : " + getPartNumber();
            throw new IllegalArgumentException( message );
        }

        return true;
    }

    @Override
    public String toString() {
        return "ItemMasterRequestDTO{" + "partNumber=" + partNumber + ", businessUnit=" + businessUnit + '}';
    }
    
}
