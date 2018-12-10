// LINT_TAG 71D9A024E82D923EA3E83BAF80BB3D9E6D54EC07E65A7F1A50266D35E012ACF0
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
    private Long riNumResultPk;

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

    public Long getRiNumResultPk() {
        return riNumResultPk;
    }

    public void setRiNumResultPk(Long riNumResultPk) {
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
        if(!this.isDeleteCriteria() && (getRiNumResultPk() == null || getRiNumResultPk() == 0)) {
            message = addMessage(message, "\nRiNumResultPk : ");
            message.append(getRiNumResultPk());
        }
        return message;
    }
}
