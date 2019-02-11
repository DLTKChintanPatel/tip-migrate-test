// LINT_TAG 47D65A6BD2C16A461EF26C75C68F4B95BFAA79B114C860CD430AF22BA5DD28E0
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
public class DateRangeRequestDTO extends RequestDTO {

    private String businessUnit;
    private Date rangeStart;
    private Date rangeEnd;

    public DateRangeRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getRangeStart() {
        return rangeStart;
    }

    public void setRangeStart(Date rangeStart) {
        this.rangeStart = rangeStart;
    }

    public Date getRangeEnd() {
        return rangeEnd;
    }

    public void setRangeEnd(Date rangeEnd) {
        this.rangeEnd = rangeEnd;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if(rangeStart == null && rangeEnd == null) {
            message = addMessage(message, "\nRange Start/Range End : At least one date required");
        }
        return message;
    }
}
