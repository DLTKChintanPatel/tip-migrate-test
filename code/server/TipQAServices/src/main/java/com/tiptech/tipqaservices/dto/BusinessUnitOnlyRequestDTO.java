// LINT_TAG D5A49F99BF6194FB31DD2E1EE45D0C1832A23BD36A6A7DC0B15A35CD5883D09E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class BusinessUnitOnlyRequestDTO extends RequestDTO {
    
    private String businessUnit;
    
    public BusinessUnitOnlyRequestDTO() {}
    
        public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }
}
