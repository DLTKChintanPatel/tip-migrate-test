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
public class InspectListRequestForPartNumberDTO {

    private String partNumber;

    public InspectListRequestForPartNumberDTO () {
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public boolean validate () throws Exception {
        boolean result = false;
        if ( partNumber == null ) {
            String message = "IP_INSPECT_REQUIRE";
            throw new IllegalArgumentException( message );
        }
        result = true;

        return result;
    }
}
