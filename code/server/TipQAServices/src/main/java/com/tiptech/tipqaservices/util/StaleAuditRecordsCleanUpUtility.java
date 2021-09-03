// LINT_TAG C5E61C107B07CA77A6F4E88264BEC33B4F0553D129AF69285A2C9B60A36F909B
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import javax.annotation.PostConstruct;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service(value = "StaleAuditRecordsCleanUpUtility")
public class StaleAuditRecordsCleanUpUtility {

    final static Logger logger = LogManager.getLogger(StaleAuditRecordsCleanUpUtility.class);

    @Autowired
    private GUserSettingsDAO gUserSettings;

   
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
            gUserSettings.cleanUpStaleAuditRecords();
            gUserSettings.cleanUpStaleLoggedInUsersRecords();
            gUserSettings.unlockStaleRecords();


        }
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
