// LINT_TAG F4815F03C0959FE706B5B63C5BD7AF571D2E92AEC49F4F04FF4FF95B25997B01
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import javax.annotation.PostConstruct;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaDelete;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.scheduling.annotation.Scheduled;

@Scope("singleton")
public class StaleAuditRecordsCleanUpUtility {

    final static Logger logger = LogManager.getLogger(StaleAuditRecordsCleanUpUtility.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDao;

    @PostConstruct
    public void onStartUp() {
        identifyStaleLoginRecordsAndPerformCleanup();
    }

    @Scheduled(fixedDelay = 86400)
    public void onSchedule() {
        identifyStaleLoginRecordsAndPerformCleanup();
    }

    public void identifyStaleLoginRecordsAndPerformCleanup() {
        if (ConnectionStats.USED_DATABASE != null) {
            cleanUpStaleAuditRecords();
            unlockStaleRecords();
        }
    }

    /*private List<GAudit> identifyStaleGAuditRecords() {
        Session session = sessionFactory.getCurrentSession();
        List<GAudit> staleAuditRecords = null;
        try {
            Date currentDate = utilDao.getDBCurrentDate();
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

    /**
     * This utility cleans up stale records from G_AUDIT table that had the last
     * ping time value older than 24 hours.
     *
     * @return
     */
    private boolean cleanUpStaleAuditRecords() {
        int deleteCount = 0;
        Date currentDate = utilDao.getDBCurrentDate();
        LocalDateTime localDateTime = currentDate.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();
        localDateTime = localDateTime.minusDays(1);
        Date currentDateMinusOneDay = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());

        Session session = sessionFactory.getCurrentSession();
        try {
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaDelete<GAudit> cd = cb.createCriteriaDelete(GAudit.class);
            Root<GAudit> root = cd.from(GAudit.class);
            cd.where(cb.lessThanOrEqualTo(root.get("lastPingTime"), currentDateMinusOneDay));
            deleteCount = session.createQuery(cd).executeUpdate();
        } catch (Exception ex) {
            logger.error("Unable to delete stale GAudit Records from the database.", ex);
            throw ex;
        }
        return (deleteCount > 0);
    }

    private boolean unlockStaleRecords() {
        int deleteCount = 0;
        Session session = sessionFactory.getCurrentSession();
        try {
            StringBuilder sb = new StringBuilder(1024);
            sb.append("DELETE FROM G_LOCK_FILE GLF \n");
            sb.append("WHERE NOT EXISTS \n");
            sb.append("(SELECT * FROM G_AUDIT GA WHERE G.LOGINID = GLF.LOCK_BY AND G.BUSINESS_UNIT = GLF.BUSINESS_UNIT )\n");
            logger.debug(sb.toString());
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.executeUpdate();
        } catch (Exception ex) {
            logger.error("Unable to delete stale GLockFile Records from the database.", ex);
            throw ex;
        }
        return (deleteCount > 0);
    }
}
