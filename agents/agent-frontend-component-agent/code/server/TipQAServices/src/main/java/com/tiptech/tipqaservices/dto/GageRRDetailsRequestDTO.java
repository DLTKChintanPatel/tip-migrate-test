// LINT_TAG 191FFFAB8B85A653D543733C9D6107206F469CB12CB8FAFE6C067C9489982509
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class GageRRDetailsRequestDTO extends RequestDTO {

    private Long gtrrsn;
    private String businessUnit;

    public GageRRDetailsRequestDTO() {
    }

    public Long getGtrrsn() {
        return gtrrsn;
    }

    public void setGtrrsn(Long gtrrsn) {
        this.gtrrsn = gtrrsn;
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
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getGtrrsn() == null || getGtrrsn() < 1) {
            message = addMessage(message, "\nGTRRSN : ");
            message.append(getGtrrsn());
        }
        return message;
    }

}
