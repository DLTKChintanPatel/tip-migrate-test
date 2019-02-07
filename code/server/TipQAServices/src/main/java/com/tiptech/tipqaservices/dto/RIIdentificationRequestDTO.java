// LINT_TAG 6BBE2C392F5DB3913D8C4BF2E0AA55323C47543545444BAA4AB9D4B55333B6C6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RIIdentificationRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;

    public RIIdentificationRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if(risn == null || risn == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(risn);
        }
        return message;
    }

    @Override
    public String toString() {
        return "RIIdentificationRequestDTO{" + "businessUnit=" + businessUnit + ", risn=" + risn + '}';
    }
    
}
