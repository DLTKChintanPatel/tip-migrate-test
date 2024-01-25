package com.tiptech.tipqaservices.dto;

import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class CustomerRequestDTO {

    private String customerNumber;
    private String businessUnit;

    public CustomerRequestDTO () {
    }

    public String getCustomerNumber () {
        return customerNumber;
    }

    public void setCustomerNumber ( String customerNumber ) {
        this.customerNumber = customerNumber;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public boolean validate () {
        if ( StringUtils.isEmpty( customerNumber ) ) {
            StringBuffer message;
            message = new StringBuffer( 500 )
                    .append( "Expects a value for the following :" )
                    .append( "\nReceived the values :" )
                    .append( "\nCustomer Number : " ).append( customerNumber );
            throw new IllegalArgumentException( message.toString() );

        }
        return true;
    }
}
