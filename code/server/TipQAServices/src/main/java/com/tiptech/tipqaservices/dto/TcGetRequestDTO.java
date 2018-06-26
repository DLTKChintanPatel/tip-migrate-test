/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class TcGetRequestDTO {
    
    private long ulsn;
    private String serialNumber;
    private String partNumber;
    private String businessUnit;

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
    
    public boolean validate() throws Exception {
        boolean result; 
        //if(this.getUlsn() <= 0 || (this.serialNumber == null))
        /*if (this.getBusinessUnit() == null || (this.getUlsn() == 0) {
            String message = "Traceable Configuration Get request expects a value for the following : \nReceived the values :Business Unit : " + getBusinessUnit()
                   + "\nULSN : " + getUlsn();
            throw new IllegalArgumentException(message);
        }*/
        result = true;

        return result;
    }

}
