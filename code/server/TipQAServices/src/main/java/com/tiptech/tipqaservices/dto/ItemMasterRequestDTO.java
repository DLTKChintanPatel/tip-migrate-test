// LINT_TAG D4B1CFD564B617FA5F2B02EDD2DFF547F375A99AA4DB7975DE275C8D7C53CD13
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
