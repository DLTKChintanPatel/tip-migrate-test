// LINT_TAG 7FBD44949203BF044ECD5951D57197C1519C73692903415F0FD93F3EAF2516F4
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
