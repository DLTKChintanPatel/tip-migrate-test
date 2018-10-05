// LINT_TAG A1B71C1323D053C3924C84D2F17871A68279AE4ADE3A136A8A5F86679AF04100
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Date;
import java.util.Objects;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */

@Service(value = "AgingService")
@Scope("singleton")
public class AgingService {
    @Autowired
    private AgingDAO agingDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired 
    MemoService memoService;
    
    public void saveAgingInfo(String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp, 
                                String deptResp, String revision, String agingMemo, String actionBy, String businessUnit) throws Exception {
        
        Date actionDate = dateUtils.getCurrentDBDate(); //lgh - 2/15/2016: Is this ever not NOW? If not, we can change the calcAgingDelay SQL to just use the database NOW there.
        Date prevActionDate = agingDAO.getPreviousActionDate(module, sequenceNumber, businessUnit);
        
        if (Objects.isNull(prevActionDate)) {
            prevActionDate = actionDate;
        }
        
        long delayMinutes = calcAgingDelay(prevActionDate, actionDate, businessUnit);
        
        long mtsn = 0;
        
        if (!StringHelper.isNullorEmpty(agingMemo)) {
            mtsn = memoService.saveMemo(module, businessUnit, agingMemo, Long.valueOf(0));
        }
    
        agingDAO.saveAgingInfo(module, sequenceNumber, beforeStatus, afterStatus, whoResp, deptResp, 
                                revision, actionBy, businessUnit, actionDate, prevActionDate, mtsn, delayMinutes);
        
    }
    
    public long calcAgingDelay(Date aPrevActionDate, Date anActionDate, String businessUnit) {
        if (Objects.isNull(aPrevActionDate) || Objects.isNull(anActionDate) || anActionDate.equals(aPrevActionDate)) {
            return 0;
        }
        int delayInMin = dateUtils.getWorkingTimeBetweenTheDates(aPrevActionDate, anActionDate, businessUnit);
        return new Long(delayInMin);
    }
}
