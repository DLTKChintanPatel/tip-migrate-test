// LINT_TAG 6DA057542C143C5BBEA41E6DC758E3504C7197899277C1BCA39A3B9A20B2F11E
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.dto.SFEDashboardNcActivityDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardRecentActivityDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSkillsDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardWorkAssignmentsDataDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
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

//import com.tiptech.tipqaservices.dto.SFEDashboardSaveOperatorRequestDTO;

@Repository(value = "SFEDashboardDAO")
@Transactional
public class SFEDashboardDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(SFEDashboardDAO.class);
    final static String KEY_SEPARATOR = "#";
    String Interval = "3M";
    public void getSFEDashboardOperatorList(String loginId, String businessUnit, String interval, Map<String, Integer> checkLoginId, List<SFEDashboardOperatorDataDTO> operatorList) {

//        try {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);


        Interval = interval;
        sql.append("SELECT * FROM ( \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("SELECT Z.LOGINID, AI.FIRSTNAME + ' ' + AI.LASTNAME as OPERATOR_NAME, \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
          sql.append("SELECT Z.LOGINID, AI.FIRSTNAME || ' ' || AI.LASTNAME as OPERATOR_NAME, \n");
        }
        sql.append("Z.OPERATION_CODE,Z.WORK_ORDER,GWO.PART_NUMBER, \n");
        sql.append("Z.MAX_CLOCKIN,  \n");
        sql.append("Z.STEP_ORDER,Z.STEP_ORDER_SUB,Z.DURATION , \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("ISNULL(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when ISNULL(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST(Z.DURATION/(ISNULL(W.OPERATION_HOURS,0) * 60)*100 AS DECIMAL(10,2)) end AS PERCENTDATA, \n");
            sql.append("ROW_NUMBER() OVER(PARTITION BY Z.LOGINID, AI.FIRSTNAME + ' ' + AI.LASTNAME ORDER BY Z.MAX_CLOCKIN DESC) AS RN \n");
        }
        else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("COALESCE(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when COALESCE(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST(Z.DURATION/(COALESCE(W.OPERATION_HOURS,0) * 60)*100 AS DECIMAL(10,2)) end AS PERCENTDATA, \n");
            sql.append("ROW_NUMBER() OVER(PARTITION BY Z.LOGINID ORDER BY Z.MAX_CLOCKIN DESC) AS RN \n");
        }
        sql.append("FROM G_WORK_ORDER_OPERATION_STEPS W \n");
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
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            if ("3M".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETUTCDATE()) \n");
            } else if ("7D".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(DAY, -7, GETUTCDATE()) \n");
            } else if ("24H".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(DAY, -1, GETUTCDATE()) \n");
            } else if ("8H".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(HOUR, -8, GETUTCDATE()) \n");
            } else {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETUTCDATE()) \n");
            }
        }  else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            if ("3M".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= ADD_MONTHS(CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE), -3)  \n");
            } else if ("7D".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= (CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE) - 7)  \n");
            } else if ("24H".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= (CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE) - 1)  \n");
            } else if ("8H".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= (CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE) -8/24)  \n");
            } else {
                sql.append("AND CLOCK_IN_OUT_TIME >= ADD_MONTHS(CAST(sys_extract_utc(SYSTIMESTAMP) AS DATE), -3)  \n");
            }
        }
        sql.append(") X \n");
        sql.append("WHERE TRANSACT_TYPE='I' \n");
        sql.append("GROUP BY LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB) Z \n");
        sql.append("ON W.WORK_ORDER = Z.WORK_ORDER and W.OPERATION_CODE = Z.OPERATION_CODE and W.STEP_ORDER=Z.STEP_ORDER AND W.STEP_ORDER_SUB = Z.STEP_ORDER_SUB \n");
        sql.append("INNER join AC_IDS AI on AI.LOGINID = Z.LOGINID \n");
        sql.append("INNER JOIN G_WORK_ORDERS GWO ON GWO.WORK_ORDER = Z.WORK_ORDER AND W.ROUTE_REV <= GWO.ROUTE_REV  " +
                "AND GWO.BUSINESS_UNIT = W.BUSINESS_UNIT\n");
        sql.append("INNER join AC_IDS_BUM AIB on AIB.LOGINID = Z.LOGINID \n");
        sql.append("WHERE AIB.SUPERVISOR=:loginId ) P \n");
        sql.append("WHERE RN=1 \n");
        sql.append("ORDER BY LOGINID, OPERATOR_NAME, MAX_CLOCKIN \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResult = query.list();
        Map<String, BigDecimal> durationSumForSpecificStep = new HashMap<>();

        for (Object[] element : queryResult) {
            SFEDashboardOperatorDataDTO record = new SFEDashboardOperatorDataDTO(element);
            checkLoginId.put((String) element[0],1);
            addDurationForWorkOrderStep(record, durationSumForSpecificStep);
            operatorList.add(record);
        }

        for(SFEDashboardOperatorDataDTO operation : operatorList) {
            operation.setDuration(durationSumForSpecificStep.get(getKeyForUniqueStep(operation)));
            setPercentageConsumed(operation);
        }
//        } catch (Exception ex) {
//            logger.error("Unable to load all fields from the database.", ex);
//            throw ex;
//        }

    }

    //Get all operators that do not have records in SFE_CLOCK but have records in G_OPERATION_WORK_STEPS table.
    public void getSFEDashboardOperatorListForNonSfeClock (String loginId, String businessUnit, Map<String, Integer> checkLoginId,  List<SFEDashboardOperatorDataDTO> operatorList) {

        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(2048);
        String concatOperator = "+";
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            concatOperator = "||";
        }
        sql.append("SELECT ai.loginId, ai.FIRSTNAME " + concatOperator + " ' ' " + concatOperator + " ai.LASTNAME as OPERATOR_NAME ,gwoos.OPERATION_CODE , gwoos.WORK_ORDER ,  gwo.PART_NUMBER, gwoos.STEP_ORDER, gwoos.STEP_ORDER_SUB, gwoos.OPERATOR \n" +
                "FROM G_WORK_ORDER_OPERATION_STEPS gwoos  \n" +
                "INNER JOIN (\n" +
                "    SELECT OPERATOR , MAX(STEP_SN) STEP_SN \n" +
                "    FROM G_WORK_ORDER_OPERATION_STEPS gwoos2 \n" +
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
            if(checkLoginId.containsKey((String)element[0]) == false) {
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
                operatorList.add(record);
                checkLoginId.put((String) element[0], 1);
            }
        }
    }

    //Get all operators that do not have records in the SFE_CLOCK and G_OPERATION_WORK_STEPS table.
    public void getSFEDashboardOperatorListForOnlyOperator (String loginId, Map<String, Integer> checkLoginId,  List<SFEDashboardOperatorDataDTO> operatorList) {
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
            if(checkLoginId.containsKey((String)element[0]) == false) {
                SFEDashboardOperatorDataDTO record = new SFEDashboardOperatorDataDTO();
                record.setOperator((String) element[0]);
                record.setOperatorName((String)element[1]);
                record.setTimeSpentPercentage(BigDecimal.ZERO);
                record.setDuration(BigDecimal.ZERO);
                record.setStandard(BigDecimal.ZERO);
                operatorList.add(record);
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

    public List<SFEDashboardRecentActivityDataDTO> getSFEDashboardRecentActivityList(String loginId, String businessUnit) {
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
            sql.append("CAST(Z.DURATION/(ISNULL(W.OPERATION_HOURS,0) * 60)*100 AS DECIMAL(10,2)) end AS PERCENTDATA \n");
        }
        else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("Z.MAX_CLOCKIN, CASE WHEN Z.MAX_CLOCKOUT=TO_DATE('2999-12-31', 'YYYY-MM-DD') THEN NULL ELSE Z.MAX_CLOCKOUT END AS MAX_CLOCKOUT, \n");
            sql.append("Z.DURATION , \n");
            sql.append("COALESCE(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when COALESCE(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST(Z.DURATION/(COALESCE(W.OPERATION_HOURS,0) * 60)*100 AS DECIMAL(10,2)) end AS PERCENTDATA \n");
        }
        sql.append("FROM G_WORK_ORDER_OPERATION_STEPS W \n");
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
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            if ("3M".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE()) \n");
            } else if ("7D".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(DAY, -7, GETDATE()) \n");
            } else if ("24H".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(DAY, -1, GETDATE()) \n");
            } else if ("8H".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(HOUR, -8, GETDATE()) \n");
            } else {
                sql.append("AND CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE()) \n");
            }
        }  else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            if ("3M".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= ADD_MONTHS(SYSDATE, -3)  \n");
            } else if ("7D".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= (SYSDATE - 7)  \n");
            } else if ("24H".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= (SYSDATE - 1)  \n");
            } else if ("8H".equals(Interval)) {
                sql.append("AND CLOCK_IN_OUT_TIME >= (SYSDATE -8/24)  \n");
            } else {
                sql.append("AND CLOCK_IN_OUT_TIME >= ADD_MONTHS(SYSDATE, -3)  \n");
            }
        }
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

    public List<SFEDashboardNcActivityDataDTO> getSFEDashboardNcActivityList(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<SFEDashboardNcActivityDataDTO> recentNcActivityList = null;
//        try {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT distinct NONCONFORM.NCNUMBER,NONCONFORM.OPERATION_CODE,NONCONFORM.NC_PN AS PART_NUMBER,NONCONFORM.NC_INSPECTOR AS AUTHOR, \n");
        sql.append("NONCONFORM.NC_WHO_RESP AS RESPONSIBLE,NONCONFORM.NC_DATE_CREAT AS DATE_CREATED,NONCONFORM.WORK_ORDER \n");
        sql.append("FROM NONCONFORM  INNER JOIN G_WORK_ORDER_OPERATION_STEPS WOS ON WOS.WORK_ORDER = NONCONFORM.WORK_ORDER \n");
        sql.append(" WHERE WOS.BUSINESS_UNIT=:businessUnit AND  NONCONFORM.NC_INSPECTOR =:loginId OR NONCONFORM.NC_WHO_RESP =:loginId \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResult = query.list();
        recentNcActivityList = new ArrayList<>();

        for (Object[] element : queryResult) {
            SFEDashboardNcActivityDataDTO record = new SFEDashboardNcActivityDataDTO(element);
            recentNcActivityList.add(record);
        }
//        } catch (Exception ex) {
//            logger.error("Unable to load all fields from the database.", ex);
//            throw ex;
//        }
        return recentNcActivityList;
    }

    public List<SFEDashboardSkillsDataDTO> getSFEDashboardSkillsList(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<SFEDashboardSkillsDataDTO> recentSkillsList = null;
//        try {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT DISTINCT GKE.SKILL_LEVEL AS SKILL,GKE.DATE_SKILL_OBTAINED AS DATE_OBTAINED,GKE.DATE_SKILL_EXPIRES AS DATE_EXPIRES, \n");
        sql.append("TP.NEXT_ASSESSMENT_DATE FROM TM_PERSONNEL TP \n");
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
//        } catch (Exception ex) {
//            logger.error("Unable to load all fields from the database.", ex);
//            throw ex;
//        }
        return recentSkillsList;
    }

    public List<SFEDashboardWorkAssignmentsDataDTO> getSFEDashboardWorkAssignmentsList(String loginId, String businessUnit, String interval) {
        Session session = sessionFactory.getCurrentSession();
        List<SFEDashboardWorkAssignmentsDataDTO> workAssignmentsList = null;
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT DISTINCT WOS.G_WORK_ORDER_OPER_STEPS_PK, WOS.OPERATOR,WOS.OPERATION_CODE, WO.PART_NUMBER,WO.WORK_ORDER,GOS.SKILL_LEVEL,WOS.WORK_CENTER, \n");
        sql.append("WO.SCH_COMPLETE_DATE,SP.PRIORITY,WO.ORDER_QTY,WOS.STEP_ORDER_DESC,WOS.STEP_ORDER,WOS.STEP_ORDER_SUB,SWOP.PRIORITY_SEQUENCE,WOS.LAUNCH_EXTERNAL_TYPE \n");
        sql.append("FROM G_WORK_ORDER_OPERATION_STEPS WOS \n");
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
            workAssignmentsList.add(record);
        }
        return workAssignmentsList;
    }

    public Boolean saveSfeOperator(SFEDashboardSaveOperatorRequestDTO request) throws SQLException {
        //TODO change to use StringBuffer for sql creation
//        BaseDTO response = null;

        StringBuilder sql = new StringBuilder(512);

        sql.append("UPDATE G_WORK_ORDER_OPERATION_STEPS \n"
                + " SET OPERATOR = :operator \n"
                + " WHERE  G_WORK_ORDER_OPER_STEPS_PK=:workOrderOperationStepsPk AND BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("operator", request.getOperator());
        query.setParameter("workOrderOperationStepsPk", request.getWorkOrderOperationStepsPk());
        query.setParameter("businessUnit", request.getBusinessUnit());
        query.executeUpdate();
        return true;
    }
}


