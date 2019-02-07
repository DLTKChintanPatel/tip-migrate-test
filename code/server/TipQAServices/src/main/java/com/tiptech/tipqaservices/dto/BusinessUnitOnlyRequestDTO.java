// LINT_TAG 8D962123D4AC71C3EB7118926DAF8C7966391E55E612BBEF42D5F385B11CE7B8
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
