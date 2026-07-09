// LINT_TAG BE0081C2C8FB461E581CC7D5AF41BD089FCCDFEFCB619290B2AFD57A46F300F3
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;

import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.service.UtilService;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

@Service(value = "StaleAuditRecordsCleanUpUtility")
public class StaleAuditRecordsCleanUpUtility {

    final static Logger logger = LogManager.getLogger(StaleAuditRecordsCleanUpUtility.class);

    @Autowired
    private GUserSettingsDAO gUserSettings;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private GSetupDAO gSetupDOA;

    @Autowired
    private FeatureFlagService featureFlagService;

    @PostConstruct
    public void onStartUp() {
        if (featureFlagService.isEnabled(FeatureFlagKeys.STARTUP_GHOST_SESSION_CLEANUP) && ConnectionStats.USED_DATABASE != null) {
            try {
                gUserSettings.resetAllLoggedInUsers();
            } catch (Exception ex) {
                logger.error("Startup session reset failed — continuing with scheduled cleanup.", ex);
            }
        }
        identifyStaleLoginRecordsAndPerformCleanup();
    }

    @PreDestroy
    public void onShutDown() {
        if (featureFlagService.isEnabled(FeatureFlagKeys.STARTUP_GHOST_SESSION_CLEANUP) && ConnectionStats.USED_DATABASE != null) {
            try {
                gUserSettings.resetAllLoggedInUsers();
            } catch (Exception ex) {
                logger.error("Shutdown session reset failed.", ex);
            }
        }
    }

//    @Scheduled(fixedDelay = 86400000)
    @Scheduled(fixedDelay = 600000) //10 minutes
    public void onSchedule() {
        identifyStaleLoginRecordsAndPerformCleanup();
    }

    public void identifyStaleLoginRecordsAndPerformCleanup() {
        if (ConnectionStats.USED_DATABASE != null) {
            // current date minus user set logout time. Defaulted to 120 ie 2 hours.
            short defaultInactiveUserTime = 120;
            GSetup gSetup = gSetupDOA.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            if (!isNull(gSetup) && !isNull(gSetup.getInactiveUserTime()) && gSetup.getInactiveUserTime() > 0) {
                defaultInactiveUserTime =  gSetup.getInactiveUserTime();
            }
            Date currentDateMinusLogoutTime = getCurrentDateMinusXMinutes(defaultInactiveUserTime);
            Date currentDateMinus12Hours = getCurrentDateMinusXHours(12);
            if(allowScheduleForCleanUpStaleAudit(currentDateMinusLogoutTime)) {
                gUserSettings.markStaleAuditRecords(currentDateMinusLogoutTime);
            }
            if(allowScheduleForCleanUpStaleLoggedInUsersRecords(currentDateMinusLogoutTime)) {
                gUserSettings.cleanUpStaleLoggedInUsersRecords(currentDateMinusLogoutTime);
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

    public Date getCurrentDateMinusXMinutes(int minusInMinutes) {
        Date currentDate = utilDAO.getCurrentUTCDate();
        LocalDateTime localDateTime = currentDate.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();
        localDateTime = localDateTime.minusMinutes(minusInMinutes);
        Date currentDateMinusXMinutes = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());
        return currentDateMinusXMinutes;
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
