// LINT_TAG FA5FFA132F631630F1F9C70EC2A224FE62D143464ABD2959D1D6DBB3207E988C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RiRecordAuditListRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;

    public RiRecordAuditListRequestDTO() {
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
