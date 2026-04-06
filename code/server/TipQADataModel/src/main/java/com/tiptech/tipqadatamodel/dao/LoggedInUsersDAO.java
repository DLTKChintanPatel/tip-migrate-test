// LINT_TAG 6606E1E76DCA067A8EF36CB809018AA838BCC6C8E00A63869132E730859B2D9
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqadatamodel.dto.LoggedInUserHistObjDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.net.InetAddress;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "LoggedInUsersDAO")
public class LoggedInUsersDAO extends BaseDAO {

    @Autowired
    private GSetupDAO gSetupDAO;

    @Transactional
    public List<LoggedInUsersList> getLoggedInUsers(boolean showAllBu, String businessUnit, String loginId, boolean isLastActivity) {
        List<LoggedInUsersList> response = new ArrayList<>();

        Session session = sessionFactory.getCurrentSession();
// No need for Cleanup Delete of logged in users on polling method. We have a cleanup in StaleAuditRecordsCleanUpUtility which runs on the cron. This will just cause heap issues.
//        final long ONE_MINUTE_IN_MILLIS = 60000;
//        short minute = gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER).getInactiveUserTime();
//        if (minute < 1) {
//            minute = 60;
//        }
        List<GLoggedInUsers> toDelete = new ArrayList<>();

//        Date date = dateUtils.getCurrentUTCDate();
//        long t = date.getTime();
//        Date cutoff = new Date(t - (minute * ONE_MINUTE_IN_MILLIS));

        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        if(!showAllBu) {
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        }
        if(isLastActivity) {
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "connectTime"));

        List<GLoggedInUsers> gLoggedInUsers = queryList(GLoggedInUsers.class, conditions, orders, session);

        for (GLoggedInUsers items: gLoggedInUsers) {
            LoggedInUsersList cur = new LoggedInUsersList();
            cur.setLoginId(items.getLoginid());
            cur.setBusinessUnit(items.getBusinessUnit());
            cur.setMachine(items.getMachine());
            cur.setConnectTime(items.getConnectTime());
            cur.setLastActive(items.getLastActive());
            cur.setWorkflow(items.getWorkflow());
            cur.setReadOnly(items.getReadOnly());

//            if (cutoff.after(items.getLastActive())) {
//                toDelete.add(items);
//            } else {
//                response.add(cur);
//            }
            response.add(cur);
        }
//        if (toDelete.size() > 0) {
//            for(GLoggedInUsers item : toDelete) {
//                session.delete(item);
//            }
//        }

        return response;
    }

    @Transactional
    public void saveOrUpdateLoggedInUsers(GLoggedInUsers request, boolean isLoginApi, String client) {
        Session session = sessionFactory.openSession();
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            Date date = dateUtils.getCurrentUTCDate();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", request.getLoginid()));
            conditions.add(new QueryCondition(ConditionType.EQ, "sessionId", request.getSessionId()));
            GLoggedInUsers response = querySingle(session, GLoggedInUsers.class, conditions);

            if (response == null) {
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
                conditions.add(new QueryCondition(ConditionType.EQ, "loginid", request.getLoginid()));
                conditions.add(new QueryCondition(ConditionType.EQ, "machine", client));
                response = querySingle(session, GLoggedInUsers.class, conditions);
            }

            if (response == null) {
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "loginid", request.getLoginid()));
                conditions.add(new QueryCondition(ConditionType.EQ, "machine", client));
                List<GLoggedInUsers> loggedInUsers = queryList(GLoggedInUsers.class, conditions, session);
                if (!loggedInUsers.isEmpty()) {
                    response = loggedInUsers.get(0);
                }
            }

            /*User already exists with same sessionId*/
            if (response != null) {
                request.setgLoggedInUsersPk(response.getgLoggedInUsersPk());
                request.setConnectTime((isLoginApi) ? date : response.getConnectTime());
                request.setMachine(client);
                request.setLastActive(date);
            } else {
                request.setConnectTime(date);
                request.setMachine(client);
                request.setLastActive(date);
            }
//            else {
//                /*check if user with same (loginId, businessUnit, Machine) exists*/
//                Criteria sql = session.createCriteria(GLoggedInUsers.class);
//                sql.add(Restrictions.eq("businessUnit", request.getBusinessUnit()));
//                sql.add(Restrictions.eq("loginid", request.getLoginid()));
//                sql.add(Restrictions.eq("machine", InetAddress.getLocalHost().getHostName()));
//                List<GLoggedInUsers> duplicate = (List<GLoggedInUsers>) sql.list();
//
//                request.setConnectTime(date);
//                request.setLastActive(date);
//                request.setMachine(InetAddress.getLocalHost().getHostName());
//
//                if (duplicate.size() > 0) {
//                    request.setgLoggedInUsersPk(duplicate.get(0).getgLoggedInUsersPk());
//                    request.setConnectTime((isLoginApi) ? date : duplicate.get(0).getConnectTime());
//                }
//            }
            saveOrUpdate(request);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
    }

    public boolean isSessionLoggedOut(String loginId, String businessUnit, String sessionId) {
        Session session = sessionFactory.openSession();
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "sessionName", sessionId));
            GAudit gAudit = querySingle(session, GAudit.class, conditions);
            return gAudit != null && "F".equals(gAudit.getIsLoggedIn());
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        } finally {
            session.close();
        }
    }

    @Transactional
    public void saveOrUpdateGAudit(GAudit request, String client) {
        Session session = sessionFactory.openSession();
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            Date date = dateUtils.getCurrentUTCDate();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", request.getLoginid()));
            conditions.add(new QueryCondition(ConditionType.EQ, "sessionName", request.getSessionName()));
            conditions.add(new QueryCondition(ConditionType.EQ, "isLoggedIn", "T"));
            GAudit response = querySingle(session, GAudit.class, conditions);

            if (response == null) {
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
                conditions.add(new QueryCondition(ConditionType.EQ, "loginid", request.getLoginid()));
                conditions.add(new QueryCondition(ConditionType.EQ, "machine", client));
                conditions.add(new QueryCondition(ConditionType.EQ, "isLoggedIn", "T"));
                response = querySingle(session, GAudit.class, conditions);
            }

            if (response == null) {
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "loginid", request.getLoginid()));
                conditions.add(new QueryCondition(ConditionType.EQ, "machine", client));
                conditions.add(new QueryCondition(ConditionType.EQ, "isLoggedIn", "T"));
                List<GAudit> gAuditList = queryList(GAudit.class, conditions, session);
                if (!gAuditList.isEmpty()) {
                    response = gAuditList.get(0);
                }
            }

            /*User already exists with same sessionId*/
            if (response != null) {
                request.setGAuditPk(response.getGAuditPk());
                request.setLoginTime(response.getLoginTime());
                request.setComments(response.getComments());
            } else {
                request.setComments(dateUtils.getCurrentUTCDate().toString());
                request.setLoginTime(dateUtils.getCurrentUTCDate());
            }
            // Only a logged-in user will be calling server side calls hence setting the logged in flag to "T".
            request.setIsLoggedIn("T");
            request.setServerName(InetAddress.getLocalHost().getHostName());
            request.setLastPingTime(date);
            request.setMachine(client);
            request.setLogoutTime(null);
            saveOrUpdate(request);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
    }

    @Transactional
    public boolean deleteLoggedInUsers(String loginId, String businessUnit, String sessionId) {
        Session session = sessionFactory.getCurrentSession();
        boolean success = false;

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "sessionId", sessionId));
        List<GLoggedInUsers> response = queryList(GLoggedInUsers.class, conditions, session);

        if (response != null && !response.isEmpty()) {
            GLoggedInUsers userDetails = response.get(0);
            session.delete(userDetails);
            success = true;
        }

        return success;
    }

    public List<LoggedInUserHistObjDTO> getUserHistObject(Date date, String businessUnit, String workflow) {
        List<LoggedInUserHistObjDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT MAX(USER_COUNT) cnt, CAST(ROUND(AVG(USER_COUNT), 0) as decimal(12,0)) av, \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" dateadd(DAY,0, datediff(day,0, DATE_HOUR)) \n");
            sql.append(" FROM G_AUDIT_HOURLY_CNT \n");
            sql.append(" WHERE DATE_HOUR >= DATEADD(day, DATEDIFF(day,0, :date)-30,0) \n");
            sql.append(" AND DATE_HOUR < DATEADD(day, DATEDIFF(day,0, :date )+1,0) \n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
            sql.append(handleWorkflowQueryString(workflow));
            sql.append(" GROUP BY (dateadd(DAY,0, datediff(day,0, DATE_HOUR))) \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" to_char(DATE_HOUR, 'mm-dd-yyyy') \n");
            sql.append(" FROM G_AUDIT_HOURLY_CNT \n");
            sql.append(" WHERE DATE_HOUR >= :date -30 \n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
            sql.append(handleWorkflowQueryString(workflow));
            sql.append(" GROUP BY to_char(DATE_HOUR, 'mm-dd-yyyy') \n");
            sql.append(" ORDER BY to_char(DATE_HOUR, 'mm-dd-yyyy') \n");
        }

        Session session = sessionFactory.openSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("date", date);
        query.setParameter("workflow", workflow);

        List<Object[]> queryResponse = query.list();
        for(Object[] element: queryResponse){
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                response.add(new LoggedInUserHistObjDTO(element, (String) element[2]));
            } else {
                response.add(new LoggedInUserHistObjDTO(element, null));
            }

        }
        session.close();
        return response;
    }

    private String handleWorkflowQueryString(String workflow) {
        String sqlString = "";
        if ("T".equals(workflow)) {
            sqlString = " AND (WORKFLOW = :workflow OR WORKFLOW IS NULL) \n";
        } else {
            sqlString = " AND WORKFLOW = :workflow \n";
        }
        return sqlString;
    }

    public Object[] getLicenseUsageCurrent(Date date, String businessUnit, String workflow) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT MAX(USER_COUNT) cnt, CAST(ROUND(AVG(USER_COUNT), 0) as decimal(12,0)) av \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("FROM G_AUDIT_HOURLY_CNT \n");
            sql.append(" WHERE DATE_HOUR >= DATEADD(day, DATEDIFF(day,0, :date),0) \n");
            sql.append(" AND DATE_HOUR < DATEADD(day, DATEDIFF(day,0, :date )+1,0) \n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
//            sql.append(" to_char(DATE_HOUR, 'yyyy-mm-dd') \n");
            sql.append(" FROM G_AUDIT_HOURLY_CNT \n");
            sql.append(" WHERE DATE_HOUR >= :date \n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
        }
        sql.append(handleWorkflowQueryString(workflow));

        Session session = sessionFactory.openSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("date", date);
        query.setParameter("workflow", workflow);

        Object[] queryResponse = (Object[]) query.uniqueResult();
        session.close();
        return queryResponse;
    }

    public Object[] getLicenseUsageWeek(Date date, String businessUnit, String workflow) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT MAX(USER_COUNT) cnt, CAST(ROUND(AVG(USER_COUNT), 0) as decimal(12,0)) av \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("FROM G_AUDIT_HOURLY_CNT \n");
            sql.append(" WHERE DATE_HOUR >= DATEADD(day, DATEDIFF(day,0, :date)-7,0) \n");
            sql.append(" AND DATE_HOUR < DATEADD(day, DATEDIFF(day,0, :date )+1,0) \n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
//            sql.append(" to_char(DATE_HOUR, 'yyyy-mm-dd') \n");
            sql.append(" FROM G_AUDIT_HOURLY_CNT \n");
            sql.append(" WHERE DATE_HOUR >= :date -7 \n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
        }
        sql.append(handleWorkflowQueryString(workflow));

        Session session = sessionFactory.openSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("date", date);
        query.setParameter("workflow", workflow);

        Object[] queryResponse = (Object[]) query.uniqueResult();
        session.close();
        return queryResponse;
    }

    public Object[] getLicenseUsageMonth(Date date, String businessUnit, String workflow) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT MAX(USER_COUNT) cnt, CAST(ROUND(AVG(USER_COUNT), 0) as decimal(12,0)) av \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("FROM G_AUDIT_HOURLY_CNT \n");
            sql.append(" WHERE DATE_HOUR >= DATEADD(day, DATEDIFF(day,0, :date)-30,0) \n");
            sql.append(" AND DATE_HOUR < DATEADD(day, DATEDIFF(day,0, :date )+1,0) \n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
//            sql.append(" to_char(DATE_HOUR, 'yyyy-mm-dd') \n");
            sql.append(" FROM G_AUDIT_HOURLY_CNT \n");
            sql.append(" WHERE DATE_HOUR >= :date -30 \n");
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
        }
        sql.append(handleWorkflowQueryString(workflow));

        Session session = sessionFactory.openSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("date", date);
        query.setParameter("workflow", workflow);

        Object[] queryResponse = (Object[]) query.uniqueResult();
        session.close();
        return queryResponse;
    }

    public List<GAudit> getGAuditRecordsByLoginId(String loginId) {
        Session session = sessionFactory.openSession();
        List<GAudit> gAuditList = new ArrayList<>();
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
            conditions.add(new QueryCondition(ConditionType.EQ, "isLoggedIn", "T"));
            gAuditList = queryList(GAudit.class, conditions, session);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
           session.close();
        }
        return gAuditList;
    }
}
