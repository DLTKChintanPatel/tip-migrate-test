// LINT_TAG B02E4337BE62FF4B23D70CDED6618971B6695D9A0BD07C474943334E5A17F02E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RICriteriaAuxRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;

    public RICriteriaAuxRequestDTO() {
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
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == null || getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        return message;
    }

    @Override
    public String toString() {
        return "RICriteriaAuxRequestDTO{" + "businessUnit=" + businessUnit + ", risn=" + risn + '}';
    }

}
