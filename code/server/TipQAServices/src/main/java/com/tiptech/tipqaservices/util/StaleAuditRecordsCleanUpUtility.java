// LINT_TAG BE0081C2C8FB461E581CC7D5AF41BD089FCCDFEFCB619290B2AFD57A46F300F3
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import javax.annotation.PostConstruct;

import com.tiptech.tipqaservices.service.UtilService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.List;

@Service(value = "StaleAuditRecordsCleanUpUtility")
public class StaleAuditRecordsCleanUpUtility {

    final static Logger logger = LogManager.getLogger(StaleAuditRecordsCleanUpUtility.class);

    @Autowired
    private GUserSettingsDAO gUserSettings;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private UtilService utilService;

   
    @PostConstruct
    public void onStartUp() {
        identifyStaleLoginRecordsAndPerformCleanup();
    }

//    @Scheduled(fixedDelay = 86400000)
    @Scheduled(fixedDelay = 3600000) //1 hour
    public void onSchedule() {
        identifyStaleLoginRecordsAndPerformCleanup();
    }

    public void identifyStaleLoginRecordsAndPerformCleanup() {
        if (ConnectionStats.USED_DATABASE != null) {
            Date currentDateMinus9Hours = getCurrentDateMinusXHours(9);
            Date currentDateMinus12Hours = getCurrentDateMinusXHours(12);
            if(allowScheduleForCleanUpStaleAudit(currentDateMinus9Hours)) {
                gUserSettings.cleanUpStaleAuditRecords(currentDateMinus9Hours);
            }
            if(allowScheduleForCleanUpStaleLoggedInUsersRecords(currentDateMinus9Hours)) {
                gUserSettings.cleanUpStaleLoggedInUsersRecords(currentDateMinus9Hours);
            }
            if(allowScheduleFoUnlockStaleRecords(currentDateMinus12Hours)) {
                gUserSettings.unlockStaleRecords(currentDateMinus12Hours);
            }
        }
    }

    public boolean allowScheduleFoUnlockStaleRecords(Date currentDateMinus12Hours) {
        List<String> businessUnitList = gUserSettings.getBusinessUnitListForLockFile(currentDateMinus12Hours);
        return utilService.canRunScheduler(businessUnitList);
    }

    public boolean allowScheduleForCleanUpStaleAudit(Date currentDateMinus9Hours) {
        List<String> businessUnitList = gUserSettings.getBuForCleanUpStaleAuditRecords(currentDateMinus9Hours);
        return utilService.canRunScheduler(businessUnitList);
    }

    public boolean allowScheduleForCleanUpStaleLoggedInUsersRecords(Date currentDateMinus9Hours) {
        List<String> businessUnitList = gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(currentDateMinus9Hours);
        return utilService.canRunScheduler(businessUnitList);
    }

    public Date getCurrentDateMinusXHours(int minusInHours) {
        Date currentDate = utilDAO.getCurrentUTCDate();
        LocalDateTime localDateTime = currentDate.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();
        localDateTime = localDateTime.minusHours(minusInHours);
        Date currentDateMinus9Hours = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());
        return currentDateMinus9Hours;
    }

    /*private List<GAudit> identifyStaleGAuditRecords() {
        Session session = sessionFactory.getCurrentSession();
        List<GAudit> staleAuditRecords = null;
        try {
            Date currentDate = utilDao.getCurrentUTCDate();
            LocalDateTime localDateTime = currentDate.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();
            localDateTime = localDateTime.minusDays(1);
            Date currentDateMinusOneDay = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());

            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GAudit> criteria = builder.createQuery(GAudit.class);
            Root<GAudit> root = criteria.from(GAudit.class);
            criteria.select(root).where(builder.lessThanOrEqualTo(root.get("lastPingTime"), currentDateMinusOneDay));
            staleAuditRecords = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to fetch stale GAuditRecords from the database.", ex);
            throw ex;
        }
        return staleAuditRecords;
    }*/

    
}
