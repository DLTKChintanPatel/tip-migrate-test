// LINT_TAG 5BDAAEB8213D5662C0AD401FDD0983E3397FCDB578C4A7A18DD0BDAA46415FA3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RIDeleteCriteriaRequestDTO extends RequestDTO {

    private String businessUnit;
    private long risn;
    private boolean deleteCriteria;
    private long riResultPk;
    private long riNumResultPk;

    public RIDeleteCriteriaRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public boolean isDeleteCriteria() {
        return deleteCriteria;
    }

    public void setDeleteCriteria(boolean deleteCriteria) {
        this.deleteCriteria = deleteCriteria;
    }

    public long getRiResultPk() {
        return riResultPk;
    }

    public void setRiResultPk(long riResultPk) {
        this.riResultPk = riResultPk;
    }

    public long getRiNumResultPk() {
        return riNumResultPk;
    }

    public void setRiNumResultPk(long riNumResultPk) {
        this.riNumResultPk = riNumResultPk;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        if(getRiResultPk() == 0) {
            message = addMessage(message, "\nRiResultPk : ");
            message.append(getRiResultPk());
        }
        if(!this.isDeleteCriteria() && getRiNumResultPk() == 0) {
            message = addMessage(message, "\nRiNumResultPk : ");
            message.append(getRiNumResultPk());
        }
        return message;
    }
}
