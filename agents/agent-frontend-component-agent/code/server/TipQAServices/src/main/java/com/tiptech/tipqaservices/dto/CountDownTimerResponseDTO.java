/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class CountDownTimerResponseDTO extends BaseDTO{
    private Long differnceBetweenDates;
    private Date currentDate;
    private Date futureDate;

    public Long getDiffernceBetweenDates() {
        return differnceBetweenDates;
    }

    public void setDiffernceBetweenDates(Long differnceBetweenDates) {
        this.differnceBetweenDates = differnceBetweenDates;
    }

    public Date getCurrentDate() {
        return currentDate;
    }

    public void setCurrentDate(Date currentDate) {
        this.currentDate = currentDate;
    }

    public Date getFutureDate() {
        return futureDate;
    }

    public void setFutureDate(Date futureDate) {
        this.futureDate = futureDate;
    }
    
    
    
}
