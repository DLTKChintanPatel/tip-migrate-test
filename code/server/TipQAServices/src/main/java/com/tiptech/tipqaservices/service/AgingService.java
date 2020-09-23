// LINT_TAG F119AEA0834B3C4FC33BF06075E13D176413EF0DE362DEB7A6C7D32D96B8575B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.Objects;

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
    private MemosDAO memosDAO;
    
    @Autowired 
    MemoService memoService;
    
    @Autowired
    private UtilDAO utilDAO;

    public void saveAgingInfo(String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp,
                              String deptResp, String revision, String agingMemo, String actionBy, String businessUnit) throws Exception {
        saveAgingInfo(module, sequenceNumber, beforeStatus, afterStatus, whoResp, deptResp, revision, agingMemo, actionBy, businessUnit, Long.valueOf(0));
    }
    
    public void saveAgingInfo(String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp, 
                                String deptResp, String revision, String agingMemo, String actionBy, String businessUnit, Long attachmentGrp) throws Exception {
        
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
                                revision, actionBy, businessUnit, actionDate, prevActionDate, mtsn, delayMinutes, attachmentGrp);
    }
    
    public void saveAgingInfo(Session session, String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp, 
                                String deptResp, String revision, String agingMemo, String actionBy, String businessUnit) throws Exception {
        saveAgingInfo(session, module, sequenceNumber, beforeStatus, afterStatus, whoResp, deptResp, revision, agingMemo, actionBy, businessUnit, Long.valueOf(0));
    }

    public void saveAgingInfo(Session session, String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp,
                                String deptResp, String revision, String agingMemo, String actionBy, String businessUnit, Long attachmentGrp) throws Exception {
        
        Date actionDate = utilDAO.getDBCurrentDate(session); //lgh - 2/15/2016: Is this ever not NOW? If not, we can change the calcAgingDelay SQL to just use the database NOW there.
        Date prevActionDate = agingDAO.getPreviousActionDate(session, module, sequenceNumber, businessUnit);
        
        if (Objects.isNull(prevActionDate)) {
            prevActionDate = actionDate;
        }
        
        long delayMinutes = calcAgingDelay(prevActionDate, actionDate, businessUnit);
        
        long mtsn = 0;
        
        if (!StringHelper.isNullorEmpty(agingMemo)) {
            mtsn = memosDAO.updateMemo(session, module, agingMemo, businessUnit, 0L);
        }
    
        agingDAO.saveAgingInfo(module, sequenceNumber, beforeStatus, afterStatus, whoResp, deptResp, 
                                revision, actionBy, businessUnit, actionDate, prevActionDate, mtsn, delayMinutes, attachmentGrp, session);
        
    }
    
    public long calcAgingDelay(Date aPrevActionDate, Date anActionDate, String businessUnit) {
        if (Objects.isNull(aPrevActionDate) || Objects.isNull(anActionDate) || anActionDate.equals(aPrevActionDate)) {
            return 0;
        }
        int delayInMin = dateUtils.getWorkingTimeBetweenTheDates(aPrevActionDate, anActionDate, businessUnit);
        return new Long(delayInMin);
    }
    
    public long calcAgingDelay(Session session, Date aPrevActionDate, Date anActionDate, String businessUnit) {
        if (Objects.isNull(aPrevActionDate) || Objects.isNull(anActionDate) || anActionDate.equals(aPrevActionDate)) {
            return 0;
        }
        int delayInMin = dateUtils.getWorkingTimeBetweenTheDates(session, aPrevActionDate, anActionDate, businessUnit);
        return new Long(delayInMin);
    }
}
