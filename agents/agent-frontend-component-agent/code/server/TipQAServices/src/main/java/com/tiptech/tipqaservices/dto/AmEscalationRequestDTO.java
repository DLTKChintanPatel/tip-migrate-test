// LINT_TAG BB3A9A41B413B548F9B5E53D92873F65F3441C46AD2D08E7E13169160744B7E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.Date;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class AmEscalationRequestDTO extends RequestDTO {

    private Long amRecordPk;
    private Long amsn;
    private String businessUnit;
    private Date nextEscDate;
    private String lastEscLoginid;

    public AmEscalationRequestDTO() {
    }

    public Long getAmRecordPk() {
        return amRecordPk;
    }

    public void setAmRecordPk(Long amRecordPk) {
        this.amRecordPk = amRecordPk;
    }

    public Long getAmsn() {
        return amsn;
    }

    public void setAmsn(Long amsn) {
        this.amsn = amsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if((this.amRecordPk == null || this.amRecordPk == 0) && (this.amsn == null || this.amsn == 0 || StringUtils.isEmpty(this.businessUnit))) {
            message = addMessage(message, "\nRecord Unique Key not provided");
        }
        return message;
    }

}
