// LINT_TAG E364235000E0858E395AC10020DE06CDFBD478A1B0017D9819D13233AC66BA8B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class BusinessUnitOnlyRequestDTO extends RequestDTO {

    private String businessUnit;

    public BusinessUnitOnlyRequestDTO() {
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
