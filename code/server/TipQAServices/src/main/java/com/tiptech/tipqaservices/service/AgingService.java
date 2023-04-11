// LINT_TAG 38BB0EC56573AA263B3481537C2AC81CE26AD1320C7F175F3072B7E3CD36725C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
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

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public void saveAgingInfo(String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp,
                              String deptResp, String revision, String agingMemo, String actionBy, String businessUnit) throws Exception {
        saveAgingInfo(module, sequenceNumber, beforeStatus, afterStatus, whoResp, deptResp, revision, agingMemo, actionBy, businessUnit, Long.valueOf(0), null);
    }

    public void saveAgingInfo(String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp,
                              String deptResp, String revision, String agingMemo, String actionBy, String businessUnit, Long attachmentGrp) throws Exception {
        saveAgingInfo(module, sequenceNumber, beforeStatus, afterStatus, whoResp, deptResp, revision, agingMemo, actionBy, businessUnit, attachmentGrp, null);
    }

    public void saveAgingInfo(String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp,
                              String deptResp, String revision, String agingMemo, String actionBy, String businessUnit, Date transactionDate) throws Exception {
        saveAgingInfo(module, sequenceNumber, beforeStatus, afterStatus, whoResp, deptResp, revision, agingMemo, actionBy, businessUnit, Long.valueOf(0), transactionDate);
    }
    
    public void saveAgingInfo(String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp, 
                                String deptResp, String revision, String agingMemo, String actionBy, String businessUnit, Long attachmentGrp, Date transactionDate) throws Exception {
        
        Date actionDate = Objects.isNull(transactionDate) ? dateUtils.getCurrentBuTimeZoneDate(businessUnit) : transactionDate; //lgh - 2/15/2016: Is this ever not NOW? If not, we can change the calcAgingDelay SQL to just use the database NOW there.
        Date tempPrevActionDate = agingDAO.getPreviousActionDate(module, sequenceNumber, businessUnit);
        Date prevActionDate = dateUtils.convertToBuTimeZone(tempPrevActionDate, businessUnitDAO.getBuTimeZone(businessUnit));
        if (Objects.isNull(prevActionDate)) {
            prevActionDate = actionDate;
        }
        
        long delayMinutes = calcAgingDelay(prevActionDate, actionDate, businessUnit);

        actionDate = Objects.isNull(transactionDate) ? dateUtils.getCurrentUTCDate() : transactionDate;
        prevActionDate = tempPrevActionDate;
        if (Objects.isNull(prevActionDate)) {
            prevActionDate = actionDate;
        }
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
        
          //lgh - 2/15/2016: Is this ever not NOW? If not, we can change the calcAgingDelay SQL to just use the database NOW there.
        Date actionDate = dateUtils.getCurrentBuTimeZoneDate(businessUnit);
        Date tempPrevActionDate = agingDAO.getPreviousActionDate(session, module, sequenceNumber, businessUnit);
        Date prevActionDate = dateUtils.convertToBuTimeZone(tempPrevActionDate, businessUnitDAO.getBuTimeZone(businessUnit));
        
        if (Objects.isNull(prevActionDate)) {
            prevActionDate = actionDate;
        }
        
        long delayMinutes = calcAgingDelay(prevActionDate, actionDate, businessUnit);

        actionDate = utilDAO.getCurrentUTCDate();
        prevActionDate = tempPrevActionDate;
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
