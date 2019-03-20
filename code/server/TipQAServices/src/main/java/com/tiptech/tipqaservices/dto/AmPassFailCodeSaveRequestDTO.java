// LINT_TAG 417E8DF3F59DB3E36875FB0B577A4C960D44043EBB59E0553A9CF742AB01635D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class AmPassFailCodeSaveRequestDTO extends RequestDTO {

    private long amPfCodesPk;
    private String pfCode;
    private String pfCodeDesc;
    private String pfCodeStatus;
    private String businessUnit;
    private String rStatus;

    public AmPassFailCodeSaveRequestDTO() {
    }

    public long getAmPfCodesPk() {
        return amPfCodesPk;
    }

    public void setAmPfCodesPk(long amPfCodesPk) {
        this.amPfCodesPk = amPfCodesPk;
    }

    public String getPfCode() {
        return pfCode;
    }

    public void setPfCode(String pfCode) {
        this.pfCode = pfCode;
    }

    public String getPfCodeDesc() {
        return pfCodeDesc;
    }

    public void setPfCodeDesc(String pfCodeDesc) {
        this.pfCodeDesc = pfCodeDesc;
    }

    public String getPfCodeStatus() {
        return pfCodeStatus;
    }

    public void setPfCodeStatus(String pfCodeStatus) {
        this.pfCodeStatus = pfCodeStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getPfCode())) {
            message = addMessage(message, "\nPass or Fail Code : ");
            message.append(getBusinessUnit());
        }
        return message;
    }
}
