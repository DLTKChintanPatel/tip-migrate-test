// LINT_TAG 9CF0C9D99051A3D77DBF27019159177B3D94CC6C75D6DBE4D9D6244C62D7517E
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
    private Long currentOrdinal;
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

    public Long getCurrentOrdinal() {
        return currentOrdinal;
    }

    public void setCurrentOrdinal(Long currentOrdinal) {
        this.currentOrdinal = currentOrdinal;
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

}
