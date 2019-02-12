// LINT_TAG 573BE37884741588C33B58E88B65DC47DE5780ABEA51F9DA5D695E47D17AF4F4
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

    @Override
    public String toString() {
        return "BusinessUnitOnlyRequestDTO{" + "businessUnit=" + businessUnit + '}';
    }
    
}
