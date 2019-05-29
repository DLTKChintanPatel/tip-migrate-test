// LINT_TAG ECE722C420BFDADDE2FDD09A33972629A6496327B2ED5E90CF57B72D7644622A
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
