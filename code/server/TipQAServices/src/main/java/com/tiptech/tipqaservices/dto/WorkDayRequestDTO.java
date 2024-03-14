// LINT_TAG 6AEFFABE640FCDEC7BEE95E4EF065ABDA25D5FD20B9AB315A8EE264C63360C93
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
