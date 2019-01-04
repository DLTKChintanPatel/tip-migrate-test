// LINT_TAG 49BACD3BDA15460A9E56298B7DA62FED3E6FC0EFF5EC3E8CA4573DDCCF2E698
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RiNcHistoryRequestDTO extends RequestDTO {

    private String businessUnit;
    private String partNumber;

    public RiNcHistoryRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getPartNumber())) {
            message = addMessage(message, "\nPart Number : ");
            message.append(getPartNumber());
        }
        return message;
    }

}
