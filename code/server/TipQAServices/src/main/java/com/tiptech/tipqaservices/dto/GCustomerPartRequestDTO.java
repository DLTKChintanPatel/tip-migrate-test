// LINT_TAG A7BE0B63C512D8EB7B1D28F592B7C5268C74A03B39C9FDD9417551360F9AECC1
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class GCustomerPartRequestDTO extends RequestDTO {
    private String customerNumber;
    private String partNumber;
    private String businessUnit;
    
    public GCustomerPartRequestDTO() {}

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getCustomerNumber())) {
            message = addMessage(message, "\nCustomer Number : ");
            message.append(getCustomerNumber());
        }
        if(StringUtils.isEmpty(getPartNumber())) {
            message = addMessage(message, "\nPart Number : ");
            message.append(getPartNumber());
        }
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        return message;
    }
}
