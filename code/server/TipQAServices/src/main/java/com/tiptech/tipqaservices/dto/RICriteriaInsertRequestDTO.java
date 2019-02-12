// LINT_TAG 31B328DDCCC2C739539BA40745A8DEDF1731F0D0C99A2BA1DCD4838E16D71BA1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RICriteriaInsertRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;
    private RiCommCrit commonCriteria;

    public RICriteriaInsertRequestDTO() {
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

    public RiCommCrit getCommonCriteria() {
        return commonCriteria;
    }

    public void setCommonCriteria(RiCommCrit commonCriteria) {
        this.commonCriteria = commonCriteria;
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
        if(getCommonCriteria() == null) {
            message = addMessage(message, "\nCriteria : null");
            message.append(getCommonCriteria());
        }
        return message;
    }

    @Override
    public String toString() {
        return "RICriteriaInsertRequestDTO{" + "businessUnit=" + businessUnit + ", risn=" + risn + ", commonCriteria=" + commonCriteria + '}';
    }

}
