package com.tiptech.tipqaservices.dto;

import org.apache.commons.lang3.StringUtils;

public class SnSetupRequestDTO {

    private String businessUnit;


    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean validate() throws Exception {
             /**
             * Login ID, Business Unit and order num cannot be null. They are
             * mandatory for WO status request. Login ID has already been
             * validated
             */
            if (StringUtils.isBlank(businessUnit)) {
                StringBuffer message;
                message = new StringBuffer(500)
                        .append("SnSetup expects a value for Business Unit and WO number.")
                        .append("\nReceived the values :")
                        .append("\nBusiness Unit : ").append(businessUnit);
                throw new IllegalArgumentException(message.toString());

            }

        return true;
    }
}
