// LINT_TAG 644C752C8FD2DB5AA5EBFF9196B9172364F00D97D03A2768532217C9F787D2D5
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
    private boolean fetchFlowableCustomElements;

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

    public boolean isFetchFlowableCustomElements() {
        return fetchFlowableCustomElements;
    }

    public void setFetchFlowableCustomElements(boolean fetchFlowableCustomElements) {
        this.fetchFlowableCustomElements = fetchFlowableCustomElements;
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
