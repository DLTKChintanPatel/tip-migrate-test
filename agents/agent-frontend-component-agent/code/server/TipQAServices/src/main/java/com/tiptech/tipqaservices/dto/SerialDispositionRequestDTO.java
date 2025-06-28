/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SerialDispositionRequestDTO extends BaseDTO {

    private String partNumber;
    private String businessUnit;
    private List<String> serialList;

    public SerialDispositionRequestDTO () {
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

    public List<String> getSerialList () {
        return serialList;
    }

    public void setSerialList ( List<String> serialList ) {
        this.serialList = serialList;
    }

    @Override
    public boolean validate() {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if ( this.getPartNumber() == null ) {
            String message = "Serial Disposition request expects a value for the following : \nReceived the values :\nPart Number : " + getPartNumber();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
