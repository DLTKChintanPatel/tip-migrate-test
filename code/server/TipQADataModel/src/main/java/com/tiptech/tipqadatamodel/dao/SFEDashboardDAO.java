// LINT_TAG D63186D1E8A4F6C8E65A84D0811EFF045D5A7FF4FFF12CD691AFCD09CD9682C4
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.dto.SFEDashboardNcActivityDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardRecentActivityDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSkillsDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardWorkAssignmentsDataDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

//import com.tiptech.tipqaservices.dto.SFEDashboardSaveOperatorRequestDTO;

@Repository(value = "SFEDashboardDAO")
@Transactional
public class SFEDashboardDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(SFEDashboardDAO.class);
    final static String KEY_SEPARATOR = "#";
    public void getSFEDashboardOperatorListForSfeClock(String loginId, String businessUnit, Set<String> alreadyIncludedLoginId, List<SFEDashboardOperatorDataDTO> operatorList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT * FROM ( \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("SELECT Z.LOGINID, AI.FIRSTNAME + ' ' + AI.LASTNAME as OPERATOR_NAME, \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
          sql.append("SELECT Z.LOGINID, AI.FIRSTNAME || ' ' || AI.LASTNAME as OPERATOR_NAME, \n");
        }
        sql.append("Z.OPERATION_CODE,Z.WORK_ORDER,GWO.PART_NUMBER, \n");
        sql.append("Z.MAX_CLOCKIN AS MAX_CLOCK_IN,  \n");
        sql.append("Z.STEP_ORDER,Z.STEP_ORDER_SUB,Z.DURATION , \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("ISNULL(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when ISNULL(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST(Z.DURATION/(ISNULL(W.OPERATION_HOURS,0) * 60)*100 AS DECIMAL(10,2)) end AS PERCENTDATA, \n");
            sql.append("CASE WHEN Z.MAX_CLOCKOUT='2999-12-31' THEN NULL ELSE Z.MAX_CLOCKOUT END AS MAX_CLOCKOUT, \n");
            sql.append("ISNULL(W.OPERATION_HOURS,0) AS operationHours, \n");
            sql.append("ROW_NUMBER() OVER(PARTITION BY Z.LOGINID, AI.FIRSTNAME + ' ' + AI.LASTNAME ORDER BY Z.MAX_CLOCKIN DESC) AS RN \n");
        }
        else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("COALESCE(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when COALESCE(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST(Z.DURATION/(COALESCE(W.OPERATION_HOURS,0) * 60)*100 AS DECIMAL(10,2)) end AS PERCENTDATA, \n");
            sql.append("CASE WHEN Z.MAX_CLOCKOUT=TO_DATE('2999-12-31', 'YYYY-MM-DD') THEN NULL ELSE Z.MAX_CLOCKOUT END AS MAX_CLOCKOUT, \n");
            sql.append("COALESCE(W.OPERATION_HOURS,0) AS operationHours, \n");
            sql.append("ROW_NUMBER() OVER(PARTITION BY Z.LOGINID ORDER BY Z.MAX_CLOCKIN DESC) AS RN \n");
        }
        sql.append("FROM G_WORK_ORDER_OPERATION_STEPS W" + getNolockString() + "\n");
        sql.append("INNER JOIN ( \n");
        sql.append("SELECT LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("CAST(SUM(DATEDIFF(MINUTE, X.CLOCKIN,ISNULL(X.CLOCKOUT, GETUTCDATE())))AS DECIMAL(10,2)) AS DURATION,\n");
            sql.append("MAX(CLOCKIN) AS MAX_CLOCKIN, MAX(ISNULL(CLOCKOUT, '2999-12-31')) AS MAX_CLOCKOUT \n");
        }  else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("CAST(SUM((((COALESCE(X.CLOCKOUT, CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE)))- X.CLOCKIN) *1440))AS DECIMAL(10,2)) AS DURATION,\n");
            sql.append("MAX(CLOCKIN) AS MAX_CLOCKIN, MAX(NVL(CLOCKOUT, TO_DATE('2999-12-31', 'YYYY-MM-DD'))) AS MAX_CLOCKOUT \n");
        }
        sql.append("FROM ( \n");
        sql.append("SELECT LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, CLOCK_IN_OUT_TIME AS CLOCKIN, TRANSACT_TYPE, \n");
        sql.append("LEAD(CLOCK_IN_OUT_TIME) OVER(PARTITION BY LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB ORDER BY CLOCK_IN_OUT_TIME)  AS CLOCKOUT \n");
        sql.append("FROM SFE_CLOCK \n");
        sql.append("WHERE BUSINESS_UNIT=:businessUnit \n");
        sql.append(") X \n");
        sql.append("WHERE TRANSACT_TYPE='I' \n");
        sql.append("GROUP BY LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB) Z \n");
        sql.append("ON W.WORK_ORDER = Z.WORK_ORDER and W.OPERATION_CODE = Z.OPERATION_CODE and W.STEP_ORDER=Z.STEP_ORDER AND W.STEP_ORDER_SUB = Z.STEP_ORDER_SUB \n");
        sql.append("INNER join AC_IDS AI on AI.LOGINID = Z.LOGINID \n");
        sql.append("INNER JOIN G_WORK_ORDERS GWO ON GWO.WORK_ORDER = Z.WORK_ORDER AND W.ROUTE_REV >= GWO.ROUTE_REV  " +
                "AND GWO.BUSINESS_UNIT = W.BUSINESS_UNIT\n");
        sql.append("INNER join AC_IDS_BUM AIB on AIB.LOGINID = Z.LOGINID \n");
        sql.append("WHERE AIB.SUPERVISOR=:loginId ) P \n");
        sql.append("WHERE RN=1 \n");
        sql.append("ORDER BY LOGINID, OPERATOR_NAME, MAX_CLOCK_IN \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResult = query.list();
        Map<String, BigDecimal> durationSumForSpecificStep = new HashMap<>();

        for (Object[] element : queryResult) {
            if (!alreadyIncludedLoginId.contains((String)element[0])) {
                SFEDashboardOperatorDataDTO record = new SFEDashboardOperatorDataDTO(element);
                alreadyIncludedLoginId.add((String) element[0]);
                addDurationForWorkOrderStep(record, durationSumForSpecificStep);
                operatorList.add(record);
            }
        }

        for(SFEDashboardOperatorDataDTO operation : operatorList) {
            operation.setDuration(durationSumForSpecificStep.get(getKeyForUniqueStep(operation)));
            setPercentageConsumed(operation);
        }
    }

    //Get all operators that do not have records in SFE_CLOCK but have records in G_OPERATION_WORK_STEPS table.
    public void getSFEDashboardOperatorListForNonSfeClock (String loginId, String businessUnit, Set<String> alreadyIncludedLoginId,  List<SFEDashboardOperatorDataDTO> operatorList) {

        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(2048);
        String concatOperator = "+";
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            concatOperator = "||";
        }
        sql.append("SELECT ai.loginId, ai.FIRSTNAME " + concatOperator + " ' ' " + concatOperator + " ai.LASTNAME as OPERATOR_NAME ,gwoos.OPERATION_CODE , gwoos.WORK_ORDER ,  gwo.PART_NUMBER, gwoos.STEP_ORDER, gwoos.STEP_ORDER_SUB, gwoos.OPERATOR, \n" +
                "gwoos.OPERATION_HOURS \n" +
                "FROM G_WORK_ORDER_OPERATION_STEPS gwoos" + getNolockString() + "\n" +
                "INNER JOIN (\n" +
                "    SELECT OPERATOR , MAX(STEP_SN) STEP_SN \n" +
                "    FROM G_WORK_ORDER_OPERATION_STEPS gwoos2" + getNolockString() + "\n" +
                "    WHERE BUSINESS_UNIT =:businessUnit\n" +
                "    GROUP BY OPERATOR \n" +
                ") b ON gwoos.STEP_SN  = b.STEP_SN AND gwoos.OPERATOR  = b.OPERATOR\n" +
                "\n" +
                "LEFT join AC_IDS ai on ai.LOGINID = gwoos.OPERATOR \n" +
                "LEFT JOIN AC_IDS_BUM aib on aib.LOGINID = gwoos.OPERATOR\n" +
                "LEFT  JOIN G_WORK_ORDERS gwo on gwo.WORK_ORDER = gwoos.WORK_ORDER  AND gwoos.ROUTE_REV <= gwo.ROUTE_REV" +
                " AND gwoos.BUSINESS_UNIT = gwo.BUSINESS_UNIT  \n" +
                "WHERE aib.SUPERVISOR =:loginId ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResult = query.list();

        for(Object[] element: queryResult) {
            if (!alreadyIncludedLoginId.contains((String)element[0])) {
                SFEDashboardOperatorDataDTO record = new SFEDashboardOperatorDataDTO();
                record.setOperator((String) element[0]);
                record.setOperatorName((String)element[1]);
                record.setOperatorCode((String) element[2] );
                record.setWorkOrder((String) element[3]);
                record.setPartNumber((String) element[4]);
                record.setStepOrder(element[5] != null ? ((BigDecimal) element[5]).longValue() : 0);
                record.setStepOrderSub(element[6] != null ? ((BigDecimal) element[6]).longValue() : 0);
                record.setTimeSpentPercentage(BigDecimal.ZERO);
                record.setDuration(BigDecimal.ZERO);
                record.setStandard(BigDecimal.ZERO);
                record.setOperationHours(element[8] != null ? ((BigDecimal) element[8]) : BigDecimal.ZERO);
                operatorList.add(record);
                alreadyIncludedLoginId.add((String) element[0]);
            }
        }
    }

    //Get all operators that do not have records in the SFE_CLOCK and G_OPERATION_WORK_STEPS table.
    public void getSFEDashboardOperatorListForOnlyOperator (String loginId, Set<String> alreadyIncludedLoginId,  List<SFEDashboardOperatorDataDTO> operatorList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();

        String concatOperator = "+";
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            concatOperator = "||";
        }
        sql.append("select ai.LOGINID , ai.FIRSTNAME " + concatOperator + " ' ' " + concatOperator + " ai.LASTNAME as OPERATOR_NAME from AC_IDS ai \n" +
                "LEFT JOIN AC_IDS_BUM aib on ai.LOGINID = aib.LOGINID \n" +
                "WHERE aib.SUPERVISOR =:loginId");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        List<Object[]> queryResult = query.list();
        for(Object[] element: queryResult) {
            if (!alreadyIncludedLoginId.contains((String) element[0])) {
                SFEDashboardOperatorDataDTO record = new SFEDashboardOperatorDataDTO();
                record.setOperator((String) element[0]);
                record.setOperatorName((String)element[1]);
                record.setTimeSpentPercentage(BigDecimal.ZERO);
                record.setDuration(BigDecimal.ZERO);
                record.setStandard(BigDecimal.ZERO);
                record.setOperationHours(BigDecimal.ZERO);
                operatorList.add(record);
                alreadyIncludedLoginId.add((String) element[0]);
            }
        }
    }



    private void addDurationForWorkOrderStep(SFEDashboardOperatorDataDTO record, Map<String, BigDecimal> durationSumForSpecificStep) {
        String key = getKeyForUniqueStep(record);
        if(!durationSumForSpecificStep.containsKey(key)) {
            durationSumForSpecificStep.put(key, BigDecimal.ZERO);
        }
        BigDecimal summationOfDuration = durationSumForSpecificStep.get(key).add(record.getDuration());
        durationSumForSpecificStep.put(key, summationOfDuration);
    }

    private void setPercentageConsumed(SFEDashboardOperatorDataDTO record) {
        if(BigDecimal.ZERO.compareTo(record.getStandard()) == 0 || BigDecimal.ZERO.compareTo(record.getDuration()) == 0) {
            record.setTimeSpentPercentage(BigDecimal.ZERO);
            return;
        }
        BigDecimal percentageTimeSpent = (record.getDuration().divide(record.getStandard(), 4, RoundingMode.HALF_EVEN)).multiply(new BigDecimal(100));
        record.setTimeSpentPercentage(percentageTimeSpent);

    }

    private String getKeyForUniqueStep(SFEDashboardOperatorDataDTO record) {
        return record.getWorkOrder() + KEY_SEPARATOR + record.getOperatorCode() + KEY_SEPARATOR + record.getStepOrder() + KEY_SEPARATOR + record.getStepOrderSub();
    }

    public List<SFEDashboardRecentActivityDataDTO> getSFEDashboardRecentActivityList(String loginId, String businessUnit, String interval) {
        Session session = sessionFactory.getCurrentSession();
        List<SFEDashboardRecentActivityDataDTO> recentActivityList = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT * FROM ( \n");
        sql.append("SELECT DISTINCT Z.LOGINID,Z.WORK_ORDER,Z.OPERATION_CODE,Z.STEP_ORDER,  \n");

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("Z.MAX_CLOCKIN, CASE WHEN Z.MAX_CLOCKOUT='2999-12-31' THEN NULL ELSE Z.MAX_CLOCKOUT END AS MAX_CLOCKOUT, \n");
            sql.append("Z.DURATION , \n");
            sql.append("ISNULL(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when ISNULL(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST(Z.DURATION/(ISNULL(W.OPERATION_HOURS,0) * 60)*100 AS DECIMAL(10,2)) end AS PERCENTDATA, \n");
            sql.append("ISNULL(W.OPERATION_HOURS,0) AS operationHours, \n");
        }
        else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("Z.MAX_CLOCKIN, CASE WHEN Z.MAX_CLOCKOUT=TO_DATE('2999-12-31', 'YYYY-MM-DD') THEN NULL ELSE Z.MAX_CLOCKOUT END AS MAX_CLOCKOUT, \n");
            sql.append("Z.DURATION , \n");
            sql.append("COALESCE(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when COALESCE(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST(Z.DURATION/(COALESCE(W.OPERATION_HOURS,0) * 60)*100 AS DECIMAL(10,2)) end AS PERCENTDATA, \n");
            sql.append("COALESCE(W.OPERATION_HOURS,0) AS operationHours, \n");
        }
        sql.append("W.BUSINESS_UNIT \n");
        sql.append("FROM G_WORK_ORDER_OPERATION_STEPS W "+getNolockString()+"\n");
        sql.append("INNER JOIN ( \n");
        sql.append("SELECT LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB,\n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("SUM(DATEDIFF(MINUTE, X.CLOCKIN,ISNULL(X.CLOCKOUT, GETDATE()))) AS DURATION,\n");
            sql.append("MAX(CLOCKIN) AS MAX_CLOCKIN, MAX(ISNULL(CLOCKOUT, '2999-12-31')) AS MAX_CLOCKOUT \n");
        }  else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("CAST(SUM((((COALESCE(X.CLOCKOUT, SYSDATE)) - X.CLOCKIN) *1440))AS DECIMAL(10,2)) AS DURATION,\n");
           //sql.append("MAX(CLOCKIN) AS MAX_CLOCKIN, MAX(COALESCE(CLOCKOUT, TO_DATE('2999-12-31', 'YYYY-MM-DD'))) AS MAX_CLOCKOUT \n");
           sql.append("MAX(CLOCKIN) AS MAX_CLOCKIN, MAX(NVL(CLOCKOUT, TO_DATE('2999-12-31', 'YYYY-MM-DD'))) AS MAX_CLOCKOUT \n");

        }
        sql.append("FROM ( \n");
        sql.append("SELECT LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, CLOCK_IN_OUT_TIME AS CLOCKIN, TRANSACT_TYPE, \n");
        sql.append("LEAD(CLOCK_IN_OUT_TIME) OVER(PARTITION BY LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB ORDER BY CLOCK_IN_OUT_TIME)  AS CLOCKOUT \n");
        sql.append("FROM SFE_CLOCK \n");
        sql.append(" WHERE BUSINESS_UNIT=:businessUnit \n");
        sql.append(" AND " + getQueryStringForFilterByInterval("CLOCK_IN_OUT_TIME", interval));
        sql.append(") X \n");
        sql.append("WHERE TRANSACT_TYPE='I' \n");
        sql.append("GROUP BY LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB) \n");
        sql.append(" Z ON W.WORK_ORDER = Z.WORK_ORDER and W.OPERATION_CODE = Z.OPERATION_CODE and W.STEP_ORDER=Z.STEP_ORDER AND W.STEP_ORDER_SUB = Z.STEP_ORDER_SUB \n");
        sql.append("INNER join AC_IDS AI on AI.LOGINID = Z.LOGINID \n");
        sql.append("INNER JOIN G_WORK_ORDERS GWO ON GWO.WORK_ORDER = Z.WORK_ORDER \n");
        sql.append("WHERE  Z.LOGINID=:loginId ) P \n");
        sql.append("ORDER BY LOGINID, MAX_CLOCKIN \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResult = query.list();
        recentActivityList = new ArrayList<>();

        for (Object[] element : queryResult) {
            SFEDashboardRecentActivityDataDTO record = new SFEDashboardRecentActivityDataDTO(element);
            recentActivityList.add(record);
        }
        return recentActivityList;
    }

    public List<SFEDashboardNcActivityDataDTO> getSFEDashboardNcActivityList(String loginId, String businessUnit, String interval) {
        Session session = sessionFactory.getCurrentSession();
        List<SFEDashboardNcActivityDataDTO> recentNcActivityList = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT distinct NONCONFORM.NCNUMBER,NONCONFORM.OPERATION_CODE,NONCONFORM.NC_PN AS PART_NUMBER,NONCONFORM.NC_INSPECTOR AS AUTHOR, \n");
        sql.append("NONCONFORM.NC_WHO_RESP AS RESPONSIBLE,NONCONFORM.NC_DATE_CREAT AS DATE_CREATED,NONCONFORM.WORK_ORDER, NONCONFORM.BUSINESS_UNIT, \n");
        sql.append("NONCONFORM.NC_STATUS, NTP.TASK_CODE, NTP.ASSIGN_TO \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("INNER JOIN G_WORK_ORDER_OPERATION_STEPS WOS "+getNolockString()+" ON WOS.WORK_ORDER = NONCONFORM.WORK_ORDER \n");
        sql.append("LEFT JOIN NC_TASK_PLAN NTP ON NTP.NCSN = NONCONFORM.NCSN AND NTP.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND  \n");
        sql.append("NONCONFORM.NC_STATUS = 'WCL' AND NTP.TASK_COMPLETE = 'F'  \n");
        sql.append(" WHERE WOS.BUSINESS_UNIT=:businessUnit AND ( NONCONFORM.NC_INSPECTOR =:loginId OR NONCONFORM.NC_WHO_RESP =:loginId OR NTP.ASSIGN_TO = :loginId ) \n");
        sql.append("AND " + getQueryStringForFilterByInterval("NONCONFORM.NC_DATE_CREAT", interval));

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResult = query.list();
        recentNcActivityList = new ArrayList<>();

        for (Object[] element : queryResult) {
            SFEDashboardNcActivityDataDTO record = new SFEDashboardNcActivityDataDTO(element);
            recentNcActivityList.add(record);
        }
        return recentNcActivityList;
    }

    public List<SFEDashboardSkillsDataDTO> getSFEDashboardSkillsList(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<SFEDashboardSkillsDataDTO> recentSkillsList = null;
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT DISTINCT GKE.SKILL_LEVEL AS SKILL,GKE.DATE_SKILL_OBTAINED AS DATE_OBTAINED,GKE.DATE_SKILL_EXPIRES AS DATE_EXPIRES, \n");
        sql.append("TP.NEXT_ASSESSMENT_DATE, GKE.DATE_EXTENDED FROM TM_PERSONNEL TP \n");
        sql.append("LEFT JOIN G_SKILLS_TO_EMP GKE ON GKE.LOGINID = TP.LOGINID \n");
        sql.append("WHERE TP.LOGINID = :loginId and GKE.BUSINESS_UNIT=:businessUnit   \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResult = query.list();
        recentSkillsList = new ArrayList<>();

        for (Object[] element : queryResult) {
            SFEDashboardSkillsDataDTO record = new SFEDashboardSkillsDataDTO(element);
            recentSkillsList.add(record);
        }
        return recentSkillsList;
    }

    public List<SFEDashboardWorkAssignmentsDataDTO> getSFEDashboardWorkAssignmentsList(String loginId, String businessUnit, String interval) {
        Session session = sessionFactory.getCurrentSession();
        List<SFEDashboardWorkAssignmentsDataDTO> workAssignmentsList = null;
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT DISTINCT WOS.G_WORK_ORDER_OPER_STEPS_PK, WOS.OPERATOR,WOS.OPERATION_CODE, WO.PART_NUMBER,WO.WORK_ORDER,GOS.SKILL_LEVEL,WOS.WORK_CENTER, \n");
        sql.append("WO.SCH_COMPLETE_DATE,SP.PRIORITY,WO.ORDER_QTY,WOS.STEP_ORDER_DESC,WOS.STEP_ORDER,WOS.STEP_ORDER_SUB,SWOP.PRIORITY_SEQUENCE,WOS.LAUNCH_EXTERNAL_TYPE, \n");
        sql.append("WOS.BUSINESS_UNIT \n");
        sql.append("FROM G_WORK_ORDER_OPERATION_STEPS WOS" + getNolockString() + "\n");
        sql.append("LEFT JOIN G_WORK_ORDERS WO ON  WOS.WORK_ORDER =WO.WORK_ORDER AND WOS.BUSINESS_UNIT = WO.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN SFE_PRIORITY SP ON WO.WORK_ORDER = SP.WORK_ORDER AND WOS.BUSINESS_UNIT = SP.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN SFE_WORK_ORDER_PRIORITY SWOP ON SP.PRIORITY = SWOP.PRIORITY \n");
        sql.append("LEFT JOIN G_OPERATION_TO_SKILL GOS ON WOS.OPERATION_CODE =GOS.OPERATION_CODE AND WOS.BUSINESS_UNIT = GOS.BUSINESS_UNIT \n");
        sql.append(" AND  WOS.PLAN_NUMBER = GOS.PLAN_NUMBER AND WOS.PLAN_REVISION = GOS.PLAN_REVISION ");
        sql.append(" WHERE  WOS.BUSINESS_UNIT=:businessUnit AND WOS.OPERATION_STATUS='W'\n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("AND WOS.DATE_MODIFIED_STEP >= DATEADD(MONTH, -3, GETDATE()) \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE))
        {
           sql.append("AND WOS.DATE_MODIFIED_STEP >= ADD_MONTHS(SYSDATE, -3)  \n");
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
       // query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        //Execute query and get response:
        List<Object[]> queryResult = query.list();
        workAssignmentsList = new ArrayList<>();

        for (Object[] element : queryResult) {
            SFEDashboardWorkAssignmentsDataDTO record = new SFEDashboardWorkAssignmentsDataDTO();
            record.setWorkOrderOperationStepsPk((element[0] != null) ? ((BigDecimal) element[0]).longValue() : 0);
            record.setOperator((String) element[1]);
            record.setOperationCode((String) element[2]);
            record.setPartNumber((String) element[3]);
            record.setWorkOrder((String) element[4]);
            record.setSkillsRequired((String) element[5]);
            record.setWorkCenter((String) element[6]);
            record.setDateCompletionSchedule((Timestamp) element[7]);
            record.setSfePriority((element[8] != null) ? (String)element[8] : null);
            record.setOrderQty((element[9] != null) ? new BigDecimal(((Number) element[9] ).toString() ) : BigDecimal.ZERO);
          //  this.orderQty = ( queryResult[3] != null ) ? new BigDecimal( ( (Number) queryResult[3] ).toString() ) : BigDecimal.ZERO;
            record.setStepOrderDesc((String) element[10]);
            record.setStepOrder((element[11] != null) ? ((BigDecimal) element[11]).longValue() : 0L);
            record.setStepOrderSub((element[12] != null) ? ((BigDecimal) element[12]).longValue() : 0L);
            record.setPrioritySequence((element[13] != null) ? ((BigDecimal) element[13]).longValue() : 0L);
            record.setOperationType((String) element[14]);
            record.setBusinessUnit((String) element[15]);
            workAssignmentsList.add(record);
        }
        return workAssignmentsList;
    }

    public Boolean saveSfeOperator(SFEDashboardSaveOperatorRequestDTO request) throws SQLException {
        //TODO change to use StringBuffer for sql creation
        String operator = request.getOperator();
        StringBuilder sql = new StringBuilder(512);
        sql.append("UPDATE G_WORK_ORDER_OPERATION_STEPS \n");
        if (StringHelper.isNullorEmpty(operator)) {
            sql.append("SET OPERATOR = NULL \n");
        } else {
            sql.append("SET OPERATOR = :operator \n");
        }
        sql.append("WHERE  G_WORK_ORDER_OPER_STEPS_PK=:workOrderOperationStepsPk AND BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if (!StringHelper.isNullorEmpty(operator)) {
            query.setParameter("operator", operator);
        }
        query.setParameter("workOrderOperationStepsPk", request.getWorkOrderOperationStepsPk());
        query.setParameter("businessUnit", request.getBusinessUnit());
        query.executeUpdate();
        return true;
    }

    private String getQueryStringForFilterByInterval(String columnName, String interval) {
        StringBuilder sb = new StringBuilder();
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            if ("3M".equals(interval)) {
                sb.append(String.format(" %s >= DATEADD(MONTH, -3, GETUTCDATE()) \n", columnName));
            } else if ("7D".equals(interval)) {
                sb.append(String.format(" %s >= DATEADD(DAY, -7, GETUTCDATE()) \n", columnName));
            } else if ("24H".equals(interval)) {
                sb.append(String.format(" %s >= DATEADD(DAY, -1, GETUTCDATE()) \n", columnName));
            } else if ("8H".equals(interval)) {
                sb.append(String.format(" %s >= DATEADD(HOUR, -8, GETUTCDATE()) \n", columnName));
            } else {
                sb.append(String.format(" %s >= DATEADD(DAY, -7, GETUTCDATE()) \n", columnName));
            }
        }  else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            if ("3M".equals(interval)) {
                sb.append(String.format(" %s >= ADD_MONTHS(CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE), -3) \n", columnName));
            } else if ("7D".equals(interval)) {
                sb.append(String.format(" %s >= (CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE) - 7) \n", columnName));
            } else if ("24H".equals(interval)) {
                sb.append(String.format(" %s >= (CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE) - 1) \n", columnName));
            } else if ("8H".equals(interval)) {
                sb.append(String.format(" %s >= (CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE) -8/24) \n", columnName));
            } else {
                sb.append(String.format(" %s >= (CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE) - 7) \n", columnName));
            }
        }
        return sb.toString();
    }
}


