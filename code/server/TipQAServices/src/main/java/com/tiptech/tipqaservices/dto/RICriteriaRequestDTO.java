// LINT_TAG 33058897AAB9B5570980F1FDA529E7820344654C57A680116A2C782DF49C0633
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RICriteriaRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;
    private boolean initialize;

    public RICriteriaRequestDTO() {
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

    public boolean isInitialize() {
        return initialize;
    }

    public void setInitialize(boolean initialize) {
        this.initialize = initialize;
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
}
