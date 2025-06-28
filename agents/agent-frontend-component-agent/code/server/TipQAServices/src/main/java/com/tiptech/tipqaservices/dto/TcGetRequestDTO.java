// LINT_TAG FD655A94D1655ABE041CD7965E49302FE3837FA2E2452F223F5F144DE417BC9C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;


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
        boolean result=false; 
        if(businessUnit != null &&
                ((this.getUlsn() > 0)||
                 (this.serialNumber != null && this.partNumber != null && this.partNumber.trim().length() > 0 && this.serialNumber.trim().length() > 0))) {
                result = true;
        }
        if(!result) {
       
            StringBuilder message = new StringBuilder(500);
            message.append("Traceable Configuration request expects a value for BU, and for ULSN or for both serial and partnumbers.")
                    .append(StringHelper.NEWLINE)
                    .append("Received the values :")
                    .append(StringHelper.NEWLINE)
                    .append("Business Unit : ")
                    .append(this.businessUnit)
                    .append(StringHelper.NEWLINE)
                    .append("ULSN : ")
                    .append(this.ulsn)
                    .append(StringHelper.NEWLINE)
                    .append("Part Number : ")
                    .append(this.partNumber)
                    .append(StringHelper.NEWLINE)
                    .append("Serial Number : ")
                    .append(this.serialNumber);
            throw new IllegalArgumentException(message.toString());
        }

        return result;
    }

}
