/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CountDownTimerResponseDTO;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service(value = "CountDownTimerService")
@Scope("singleton")
public class CountDownTimerService {
    
    @Autowired
    DateUtils dateUtils;
    
    public CountDownTimerResponseDTO getCountdownInfo(BaseDTO req) throws ParseException, SQLException{
        CountDownTimerResponseDTO response = new CountDownTimerResponseDTO();
        Date dt1 = dateUtils.getCurrentDBDateForCountdown();
        String datestring = "2017/11/08 07:50:00";
        SimpleDateFormat format = new SimpleDateFormat("yyyy/MM/dd HH:mm:ss");
        Date dt2 = format.parse(datestring);
        
        long diff = dt2.getTime() - dt1.getTime();
        Long diffSeconds = diff / 1000 % 60;
        long diffMinutes = diff / (60 * 1000) % 60;
        long diffHours = diff / (60 * 60 * 1000);
        int diffInDays = (int) ((dt2.getTime() - dt1.getTime()) / (1000 * 60 * 60 * 24));
        response.setDiffernceBetweenDates(diff);
        response.setCurrentDate(dt1);
        response.setFutureDate(dt2);
        return response;
    }
}
