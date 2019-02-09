// LINT_TAG 7F153B5DF3284C6C5C7D5F9990B5C09EFDF82A0EA38AB590A13A5F5E9D77DD45
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class WorkDayRequestDTO extends RequestDTO {

    private GWorkDays workDay;

    public WorkDayRequestDTO() {
    }

    public GWorkDays getWorkDay() {
        return workDay;
    }

    public void setWorkDay(GWorkDays workDay) {
        this.workDay = workDay;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(workDay == null) {
            message = addMessage(message, "\nWork Day : no work day provided");
        } else {
            if(StringUtils.isEmpty(workDay.getBusinessUnit())) {
                message = addMessage(message, "\nBusiness Unit : ");
                message.append(workDay.getBusinessUnit());
            }
            if(workDay.getGWorkDaysPk() == 0 && workDay.getCalendarDate() == null) {
                message = addMessage(message, "\nPK/Calendar Date : At least one date required");
            }
        }
        return message;
    }
}
