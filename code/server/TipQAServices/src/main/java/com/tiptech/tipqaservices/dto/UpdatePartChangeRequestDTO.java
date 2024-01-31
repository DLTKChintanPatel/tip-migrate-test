/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class UpdatePartChangeRequestDTO {

    private String ulSerialNumber;
    private String ulPartNumber;
    private String llSerialNumber;
    private String llPartNumber;
    private String llPk;
    private String businessUnit;
    private String newLLSerialNumber;
    private String newLLPartNumber;

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlPk() {
        return llPk;
    }

    public void setLlPk(String llPk) {
        this.llPk = llPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNewLLSerialNumber() {
        return newLLSerialNumber;
    }

    public void setNewLLSerialNumber(String newLLSerialNumber) {
        this.newLLSerialNumber = newLLSerialNumber;
    }

    public String getNewLLPartNumber() {
        return newLLPartNumber;
    }

    public void setNewLLPartNumber(String newLLPartNumber) {
        this.newLLPartNumber = newLLPartNumber;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Update Part Change request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
