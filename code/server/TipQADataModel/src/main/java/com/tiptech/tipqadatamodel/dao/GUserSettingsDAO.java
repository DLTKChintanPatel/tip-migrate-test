// LINT_TAG 3D383A133EFD05C15750639D0C7DCC9F9D2E55D51BA73A5B2A840506FCB80CFA
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.GApprGrpSuppRel;
import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.engine.jdbc.ClobProxy;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaDelete;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.CriteriaUpdate;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.net.InetAddress;
import java.sql.Clob;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GUserSettingsDAO")
@Transactional
public class GUserSettingsDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(GUserSettingsDAO.class);


    public GUserSettings getGUserSettings(String loginId, String settingType, String genericName, String specificName){
        final String MODULE = "WEB";
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        // conditions.add(new QueryCondition(ConditionType.EQ, "version", VERSION));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", specificName));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", settingType));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", genericName));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "GUserSettingsPk"));
        List<GUserSettings> list = queryList(GUserSettings.class, conditions, orderConditions, session);
        if(list == null || list.isEmpty()) {
            return null;
        } else {
            return list.get(0);
        }
    }

    public GUserSettings getGlobalGUserSettings(String settingType, String genericName, String specificName){
        final String MODULE = "WEB";
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", specificName));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", settingType));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", genericName));
        GUserSettings gUserSettings = querySingle(session, GUserSettings.class, conditions);
        return gUserSettings;
    }

    public boolean updateGUserSettings(String loginId, String settingType, String genericName, String specificName, String ldata){
        String MODULE = "WEB";
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        //No need to query by login id for Global settings
        if(!"7".equals(settingType)){
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
//        conditions.add(new QueryCondition(ConditionType.EQ, "version", VERSION));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", specificName));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", settingType));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", genericName));
        List<GUserSettings> gUserSettingsList = queryList(GUserSettings.class, conditions, session);
        GUserSettings gUserSettings = null;
        if (gUserSettingsList != null && gUserSettingsList.size() > 0) {
            gUserSettings = gUserSettingsList.get(0);
        }
        if (gUserSettings == null) {
            gUserSettings = new GUserSettings();
            if("7".equals(settingType)){
                gUserSettings.setLoginid(null);
            }else{
                gUserSettings.setLoginid(loginId);
            }
            gUserSettings.setModule(MODULE);
            gUserSettings.setSettingType(settingType);
            gUserSettings.setGenericName(genericName);
            gUserSettings.setSpecificName(specificName);
         //   gUserSettings.setVersion(VERSION);
            // rjw: saving as hibernate, we need to convert to clob
//                Clob clob = new SerialClob(ldata.toCharArray());
//                gUserSettings.setLData(clob);
            Clob clob = ClobProxy.generateProxy(ldata);

            gUserSettings.setLData(clob);
            session.save(gUserSettings);
            return true;
        } else {
            // rjw: not sure why, but during updateRelation the version is being updated from 3 to 4,
            // so used executeUpdate instead to just updateRelation the 1 field
            //   gUserSettings.setLData(lData);
            //   session.updateRelation(gUserSettings);

            StringBuilder sql = new StringBuilder(2048);
            sql.append("UPDATE G_USER_SETTINGS ");
            sql.append("SET L_DATA = :ldata ");
            sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
            // rjw: doing updateRelation via execute, needed to treat as string or
            //  the L_DATA was getting corrupted.
            query.setParameter("ldata", ldata);
            int result = query.executeUpdate();
            return result > 0;
        }
    }

    /**
     *
     * Fetches all pre-built queries from G_USER_SETTINGS table for the given login id and criteria.
     *
     * @param loginId
     * @param settingType
     * @param genericName
     * @param specificName
     * @return
     */
    public List<GUserSettings> getAllGUserSettings(String loginId, String settingType, String genericName, String specificName){
        final String MODULE = "WEB";
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", specificName));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", settingType));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", genericName));
        return queryList(GUserSettings.class, conditions, session);
    }

    public GUserSettings getGUserSplitterSettings(String loginId, String screenName, String configName, String moduleId){
        long Version = 3L;
        String SplitterSpecificName = "TIP_SPLITTER_STATE";
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", moduleId));
        conditions.add(new QueryCondition(ConditionType.EQ, "version", Version));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SplitterSpecificName));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", screenName));
        if(!StringHelper.isNullorEmpty(configName)){
            conditions.add(new QueryCondition(ConditionType.EQ, "SData", configName));
        }else{
            conditions.add(new QueryCondition(ConditionType.NULL, "SData", null));
        }
        GUserSettings gUserSettings = querySingle(session, GUserSettings.class, conditions);
        return gUserSettings;
    }

    public boolean updateGUserSplitterSettings(String loginId, String screenName, String configName, String ldata, String moduleId){
        long Version = 3L;
        String SplitterSpecificName = "TIP_SPLITTER_STATE";
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", moduleId));
        conditions.add(new QueryCondition(ConditionType.EQ, "version", Version));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SplitterSpecificName));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", screenName));
        if(!StringHelper.isNullorEmpty(configName)){
            conditions.add(new QueryCondition(ConditionType.EQ, "SData", configName));
        }else{
            conditions.add(new QueryCondition(ConditionType.NULL, "SData", null));
        }
        GUserSettings gUserSettings = querySingle(session, GUserSettings.class, conditions);
        try {
            if (gUserSettings == null) {
                gUserSettings = new GUserSettings();
                gUserSettings.setLoginid(loginId);
                gUserSettings.setModule(moduleId);
                gUserSettings.setSettingType("4");
                gUserSettings.setGenericName(screenName);
                gUserSettings.setSpecificName(SplitterSpecificName);
                gUserSettings.setSData(configName);
                gUserSettings.setVersion(Version);
                Clob clob = ClobProxy.generateProxy(ldata);
                gUserSettings.setLData(clob);
                session.save(gUserSettings);
                return true;
            } else {
                // rjw: not sure why, but during updateRelation the version is being updated from 3 to 4,
                // so used executeUpdate instead to just updateRelation the 1 field
                //   gUserSettings.setLData(lData);
                //   session.updateRelation(gUserSettings);

                StringBuilder sql = new StringBuilder(2048);
                sql.append("UPDATE G_USER_SETTINGS ");
                sql.append("SET L_DATA = :ldata ");
                sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
                NativeQuery query = session.createNativeQuery(sql.toString());
                query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
                // rjw: doing updateRelation via execute, needed to treat as string or
                //  the L_DATA was getting corrupted.
                query.setParameter("ldata", ldata);
                int result = query.executeUpdate();
                return result > 0;
            }
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * This utility cleans up stale records from G_AUDIT table after
     * the hourly logged in users count is populated in G_AUDIT_HOURLY_CNT table
     *
     * @return
     */
    @Transactional
    public boolean cleanUpStaleAuditRecords() {
        int deleteCount = 0;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaDelete<GAudit> cd = cb.createCriteriaDelete(GAudit.class);
            Root<GAudit> root = cd.from(GAudit.class);
            cd.where(cb.notEqual(root.get("isLoggedIn"), "T"));
            deleteCount = session.createQuery(cd).executeUpdate();
        } catch (Exception ex) {
            logger.error("Unable to delete stale GAudit Records from the database.", ex);
            throw ex;
        }
        return (deleteCount > 0);
    }

    @Transactional
    public List<String> getBuForCleanUpStaleAuditRecords(Date currentDateMinus9Hours) {
        List<String> businessUnitList = new ArrayList<>();
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<String> criteria = builder.createQuery(String.class);
            Root<GAudit> root = criteria.from(GAudit.class);
            List<Predicate> predicates = new ArrayList<>();

            predicates.add(builder.lessThanOrEqualTo(root.get("lastPingTime"), currentDateMinus9Hours));
            criteria.select(root.get("businessUnit"))
                    .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                    .distinct(true);
            businessUnitList.addAll(session.createQuery(criteria).list());
        } catch (Exception ex) {
            logger.error(ex);
            throw ex;
        }
        return businessUnitList;
    }

    @Transactional
    public List<String> getBuForCleanUpStaleLoggedInUsersRecords(Date currentDateMinus9Hours) {
        List<String> businessUnitList = new ArrayList<>();
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<String> criteria = builder.createQuery(String.class);
            Root<GLoggedInUsers> root = criteria.from(GLoggedInUsers.class);
            List<Predicate> predicates = new ArrayList<>();

            predicates.add(builder.lessThanOrEqualTo(root.get("lastActive"), currentDateMinus9Hours));
            criteria.select(root.get("businessUnit"))
                    .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                    .distinct(true);
            businessUnitList.addAll(session.createQuery(criteria).list());
        } catch (Exception ex) {
            logger.error(ex);
            throw ex;
        }
        return businessUnitList;
    }

    @Transactional
    public boolean cleanUpStaleLoggedInUsersRecords(Date currentDateMinus9Hours) {
        int deleteCount = 0;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaDelete<GLoggedInUsers> cd = cb.createCriteriaDelete(GLoggedInUsers.class);
            Root<GLoggedInUsers> root = cd.from(GLoggedInUsers.class);
            cd.where(cb.lessThanOrEqualTo(root.get("lastActive"), currentDateMinus9Hours));
            deleteCount = session.createQuery(cd).executeUpdate();
        } catch (Exception ex) {
            logger.error("Unable to delete stale Logged In User Records from the database.", ex);
            throw ex;
        }
        return (deleteCount > 0);
    }

    @Transactional
    public boolean unlockStaleRecords(Date currentDateMinusTwelveHours) {
        List<String> loginIds = getLoginIdsFromAudit();
        List<String> loginIdsWithQuote = new ArrayList<>();
        for (String loginId : loginIds) {
            loginIdsWithQuote.add(StringHelper.stringToSQLString(loginId));
        }
        int deleteCount = 0;
        try {
            StringBuilder sb = new StringBuilder(1024);
            sb.append("DELETE FROM G_LOCK_FILE \n");
            sb.append(" WHERE (\n");
            sb.append(getNotInClause("LOCK_BY", loginIdsWithQuote));
            sb.append(" AND  LOCK_BY != 'system') \n");
            sb.append(" OR (LOCK_BY = 'system' AND LOCK_DATE <= :lastDayTime)\n");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("lastDayTime", currentDateMinusTwelveHours);
            deleteCount = query.executeUpdate();
        } catch (Exception ex) {
            logger.error("Unable to delete stale GLockFile Records from the database.", ex);
            throw ex;
        }
        return (deleteCount > 0);
    }

    @Transactional
    public List<String> getBusinessUnitListForLockFile(Date currentDateMinusTwelveHours) {
        List<String> loginIds = getLoginIdsFromAudit();
        List<String> loginIdsWithQuote = new ArrayList<>();
        for (String loginId : loginIds) {
            loginIdsWithQuote.add(StringHelper.stringToSQLString(loginId));
        }
        List<String> businessUnitList;
        try {
            StringBuilder sb = new StringBuilder(1024);
            sb.append("SELECT BUSINESS_UNIT FROM G_LOCK_FILE \n");
            sb.append(" WHERE (\n");
            sb.append(getNotInClause("LOCK_BY", loginIdsWithQuote));
            sb.append(" AND  LOCK_BY != 'system') \n");
            sb.append(" OR (LOCK_BY = 'system' AND LOCK_DATE <= :lastDayTime)\n");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("lastDayTime", currentDateMinusTwelveHours);
            businessUnitList = query.list();
        } catch (Exception ex) {
            logger.error(ex);
            throw ex;
        }
        return businessUnitList;
    }

    public GUserSettings getGUserCollapsiblePanelStateSettings(String loginId, String moduleId, long version,
                                                   String genericName, String specificName) {
        Session session = sessionFactory.getCurrentSession();
        return getGUserCollapsiblePanelStateSettings(session, loginId, moduleId, version, genericName, specificName);
    }

    public GUserSettings getGUserCollapsiblePanelStateSettings(Session session, String loginId, String moduleId, long version,
                                                   String genericName, String specificName) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", moduleId));
        conditions.add(new QueryCondition(ConditionType.EQ, "version", version));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", genericName));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", specificName));
        conditions.add(new QueryCondition(ConditionType.NULL, "SData", null));
        return querySingle(session, GUserSettings.class, conditions);
    }

    public boolean saveOrUpdateCollapsiblePanelStateGUserSettings(String loginId, String genericName, String configName, String ldata, String moduleId) {
        long version = 3L;
        String specificName = "COLLAPSIBLE_PANEL_STATE";
        Session session = sessionFactory.getCurrentSession();
        GUserSettings gUserSettings = getGUserCollapsiblePanelStateSettings(session, loginId, moduleId, version, genericName, specificName);
        try {
            if (gUserSettings == null) {
                gUserSettings = prepareGUserSettingsForCollapsiblePanel(session, loginId, genericName, configName, ldata, moduleId, version, specificName);
                session.save(gUserSettings);
                return true;
            } else {
                StringBuilder sql = new StringBuilder(2048);
                sql.append("UPDATE G_USER_SETTINGS ");
                sql.append("SET L_DATA = :ldata ");
                sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
                NativeQuery query = session.createNativeQuery(sql.toString());
                query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
                query.setParameter("ldata", ldata);
                int result = query.executeUpdate();
                return result > 0;
            }
        } catch (Exception e) {
            return false;
        }
    }

    private GUserSettings prepareGUserSettingsForCollapsiblePanel(Session session, String loginId, String genericName, String configName,
                                                                String ldata, String moduleId, long version, String specificName) {
        GUserSettings gUserSettings = new GUserSettings();
        gUserSettings.setLoginid(loginId);
        gUserSettings.setModule(moduleId);
        gUserSettings.setSettingType("4");
        gUserSettings.setGenericName(genericName);
        gUserSettings.setSpecificName(specificName);
        gUserSettings.setSData(configName);
        gUserSettings.setVersion(version);
        Clob clob = ClobProxy.generateProxy(ldata);
        gUserSettings.setLData(clob);
        return gUserSettings;
    }

    public boolean checkWhoRespInternal(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        if (isLoginId(loginId)) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            return queryList(AcIdSupplierRel.class, conditions, session).size() > 0;
        } else {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", loginId));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            return queryList(GApprGrpSuppRel.class, conditions, session).size() > 0;
        }

    }

    private boolean isLoginId(String loginId) {
        return loginId.equals(loginId.toLowerCase());
    }

    @Transactional
    public List<String> getLoginIdsFromAudit() {
        List<String> loginIdList = new ArrayList<>();
        try {
            StringBuilder sb = new StringBuilder(1024);
            sb.append("SELECT GA.LOGINID FROM G_AUDIT GA WHERE GA.IS_LOGGED_IN = 'T' \n");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sb.toString());
            loginIdList = query.list();
        } catch (Exception ex) {
            logger.error(ex);
            throw ex;
        }
        return loginIdList;
    }

    @Transactional
    public void resetAllLoggedInUsers() {
        try {
            String serverName = InetAddress.getLocalHost().getHostName();
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaUpdate<GAudit> cu = cb.createCriteriaUpdate(GAudit.class);
            Root<GAudit> root = cu.from(GAudit.class);
            cu.set("isLoggedIn", "F");
            cu.where(cb.and(
                    cb.equal(root.get("isLoggedIn"), "T"),
                    cb.equal(root.get("serverName"), serverName)
            ));
            session.createQuery(cu).executeUpdate();
            logger.info("resetAllLoggedInUsers: ghost sessions cleared for server: " + serverName);
        } catch (Exception ex) {
            logger.error("Unable to reset logged-in users on startup/shutdown.", ex);
        }
    }

    /**
     * This utility sets IS_LOGGED_IN to "F" for records from G_AUDIT table that had the last
     * ping time value older than 24 hours.
     *
     * @return
     */
    @Transactional
    public boolean markStaleAuditRecords(Date currentDateMinus9Hours) {
        int updateCount = 0;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaUpdate<GAudit> cu = cb.createCriteriaUpdate(GAudit.class);
            Root<GAudit> root = cu.from(GAudit.class);
            cu.set("isLoggedIn", "F");
            cu.where(cb.and(
                    cb.lessThanOrEqualTo(root.get("lastPingTime"), currentDateMinus9Hours)),
                    cb.notEqual(root.get("isLoggedIn"), "F")
            );
            updateCount = session.createQuery(cu).executeUpdate();
        } catch (Exception ex) {
            logger.error("Unable to mark stale GAudit Records from the database.", ex);
            throw ex;
        }
        return (updateCount > 0);
    }
}
