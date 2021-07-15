// LINT_TAG 37D7F5AB52BA52CDD0B1DF80700EC4C40E7CF5BB82A0E337C10F7DBE109C27CB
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
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

//import com.tiptech.tipqaservices.dto.SFEDashboardSaveOperatorRequestDTO;

@Repository(value = "SFEDashboardDAO")
@Transactional
public class SFEDashboardDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(SFEDashboardDAO.class);

    public List<SFEDashboardOperatorDataDTO> getSFEDashboardOperatorList(String loginId, String businessUnit, String interval) {
        List<SFEDashboardOperatorDataDTO> operatorList = null;
//        try {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        String Interval = interval;
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("SELECT Y.LOGINID,AC_IDS.FIRSTNAME + ' ' + AC_IDS.LASTNAME AS OPERATOR_NAME,Y.OPERATION_CODE, \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("SELECT Y.LOGINID,AC_IDS.FIRSTNAME || ' ' || AC_IDS.LASTNAME AS OPERATOR_NAME,Y.OPERATION_CODE, \n");
        }
        sql.append("G_WORK_ORDERS.WORK_ORDER, G_WORK_ORDERS.PART_NUMBER, Y.CLOCK_IN_OUT_TIME, \n");
        sql.append("Y.STEP_ORDER,Y.STEP_ORDER_SUB,\n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("(DATEDIFF(minute, Y.CLOCK_IN_OUT_TIME, GETDATE())) AS DURATION, \n");
            sql.append("Y.OPERATION_HOURS * 60 AS STANDARD, \n");
            sql.append("CAST((((DATEDIFF(minute, Y.CLOCK_IN_OUT_TIME, GETDATE()))/NULLIF(Y.OPERATION_HOURS*60,0)) * 100) AS DECIMAL(10,2)) \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("((SYSDATE - Y.CLOCK_IN_OUT_TIME)*1440) AS DURATION, \n");
            sql.append("Y.OPERATION_HOURS * 60 AS STANDARD, \n");
           // sql.append("CAST(COALESCE(((((SYSDATE -Y.CLOCK_IN_OUT_TIME)*1440)/NULLIF(Y.OPERATION_HOURS*60,0)) * 100),BigDecimal.ZERO) AS DECIMAL(10,2)) \n");
              sql.append("CAST(((((SYSDATE -Y.CLOCK_IN_OUT_TIME)*1440)/NULLIF(Y.OPERATION_HOURS*60,0)) * 100) AS DECIMAL(10,2)) \n");
           // sql.append("(SYSDATE - Y.CLOCK_IN_OUT_TIME)*1440 \n");
        }
        sql.append("FROM (\n" +
                "\tselect * from (\n" +
                "\t\tselect I.LOGINID, I.CLOCK_IN_OUT_TIME, I.WORK_ORDER, I.OPERATION_CODE, \n");
        sql.append("WOS.STEP_ORDER,WOS.STEP_ORDER_SUB,WOS.OPERATION_HOURS, \n");
        sql.append("ROW_NUMBER() OVER(PARTITION BY I.LOGINID ORDER BY I.CLOCK_IN_OUT_TIME DESC) AS ROW_NO \n");
        sql.append("FROM G_WORK_ORDER_OPERATION_STEPS WOS \n");
        sql.append("INNER JOIN SFE_CLOCK I ON I.OPERATION_CODE = WOS.OPERATION_CODE AND I.WORK_ORDER=WOS.WORK_ORDER \n");
        sql.append("AND I.STEP_ORDER = WOS.STEP_ORDER AND I.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB \n");
        sql.append(" WHERE WOS.BUSINESS_UNIT=:businessUnit  \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            if ("3M".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE())) X \n");
            } else if ("7D".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(DAY, -7, GETDATE())) X \n");
            } else if ("24H".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(DAY, -1, GETDATE())) X \n");
            } else if ("8H".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(HOUR, -8, GETDATE())) X \n");
            } else {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE())) X \n");
            }
        }  else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            if ("3M".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= ADD_MONTHS(SYSDATE, -3)) X \n");
            } else if ("7D".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= SYSDATE - 7) X \n");
            } else if ("24H".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= SYSDATE - 1) X \n");
            } else if ("8H".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= (SYSDATE -8/24)) X \n");
            } else {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= ADD_MONTHS(SYSDATE, -3)) X \n");
            }
        }
        sql.append("WHERE ROW_NO = 1) Y \n");
        sql.append(" LEFT JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = Y.WORK_ORDER \n");
        sql.append("LEFT JOIN AC_IDS_BUM  ON AC_IDS_BUM.LOGINID =Y.LOGINID \n");
        sql.append("LEFT JOIN AC_IDS ON AC_IDS_BUM.LOGINID = AC_IDS.LOGINID \n");
        sql.append("where AC_IDS_BUM.SUPERVISOR = :loginId \n");
        sql.append("ORDER BY Y.CLOCK_IN_OUT_TIME DESC \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResult = query.list();
        operatorList = new ArrayList<>();

        for (Object[] element : queryResult) {
            SFEDashboardOperatorDataDTO record = new SFEDashboardOperatorDataDTO(element);
            operatorList.add(record);
        }
//        } catch (Exception ex) {
//            logger.error("Unable to load all fields from the database.", ex);
//            throw ex;
//        }
        return operatorList;
    }

    public List<SFEDashboardRecentActivityDataDTO> getSFEDashboardRecentActivityList(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<SFEDashboardRecentActivityDataDTO> recentActivityList = null;

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT  I.LOGINID,I.OPERATION_CODE, I.CLOCK_IN_OUT_TIME,G_WORK_ORDERS.WORK_ORDER,\n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("(DATEDIFF(minute, I.CLOCK_IN_OUT_TIME, GETDATE())) AS DURATION, \n");
            sql.append("WOS.OPERATION_HOURS * 60 AS STANDARD,\n");
            sql.append("CAST((((DATEDIFF(minute, I.CLOCK_IN_OUT_TIME, GETDATE()))/NULLIF(WOS.OPERATION_HOURS*60,0)) * 100) AS DECIMAL(10,2)) \n");
            sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS WOS \n");
            sql.append("LEFT JOIN SFE_CLOCK I ON I.WORK_ORDER=WOS.WORK_ORDER AND I.STEP_ORDER = WOS.STEP_ORDER AND I.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB \n");
            sql.append("LEFT JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = I.WORK_ORDER \n");
            sql.append(" WHERE I.LOGINID = :loginId AND I.BUSINESS_UNIT=:businessUnit \n");
            sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE()) \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("((SYSDATE - I.CLOCK_IN_OUT_TIME)*1440) AS DURATION,\n");
            sql.append("WOS.OPERATION_HOURS * 60 AS STANDARD,\n");
            sql.append("CAST(((((SYSDATE - I.CLOCK_IN_OUT_TIME)*1440)/NULLIF(WOS.OPERATION_HOURS*60,0)) * 100) AS DECIMAL(10,2)) \n");
            sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS WOS \n");
            sql.append("LEFT JOIN SFE_CLOCK I ON I.WORK_ORDER=WOS.WORK_ORDER AND I.STEP_ORDER = WOS.STEP_ORDER AND I.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB \n");
            sql.append("LEFT JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = I.WORK_ORDER \n");
            sql.append(" WHERE I.LOGINID = :loginId AND I.BUSINESS_UNIT=:businessUnit \n");
            sql.append("AND I.CLOCK_IN_OUT_TIME >= ADD_MONTHS(SYSDATE, -3) \n");
        }

//        sql.append(" AND NOT EXISTS ( \n");
//        sql.append(" SELECT 1 \n");
//        sql.append("FROM SFE_CLOCK O \n");
//        sql.append("WHERE O.OPERATION_CODE = I.OPERATION_CODE \n");
//        sql.append("AND O.WORK_ORDER = I.WORK_ORDER \n");
//        sql.append("AND TRANSACT_TYPE = 'O' \n");
//        sql.append("AND O.CLOCK_IN_OUT_TIME > I.CLOCK_IN_OUT_TIME \n");
//        sql.append(") \n");
        sql.append(" ORDER BY I.CLOCK_IN_OUT_TIME DESC \n");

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
        String Interval = interval;

        sql.append("SELECT DISTINCT WOS.G_WORK_ORDER_OPER_STEPS_PK, WOS.OPERATOR,I.OPERATION_CODE, WO.PART_NUMBER,WO.WORK_ORDER,GOS.SKILL_LEVEL,WOS.WORK_CENTER, \n");
        sql.append("WO.SCH_COMPLETE_DATE,SP.PRIORITY,WO.ORDER_QTY,WOS.STEP_ORDER_DESC,WOS.STEP_ORDER,WOS.STEP_ORDER_SUB,SWOP.PRIORITY_SEQUENCE \n");
        sql.append("FROM G_WORK_ORDER_OPERATION_STEPS WOS \n");
        sql.append("LEFT JOIN SFE_CLOCK I ON I.OPERATION_CODE = WOS.OPERATION_CODE AND I.WORK_ORDER=WOS.WORK_ORDER \n");
        sql.append("AND I.STEP_ORDER = WOS.STEP_ORDER AND I.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB \n");
        sql.append("LEFT JOIN G_WORK_ORDERS WO ON  I.WORK_ORDER =WO.WORK_ORDER AND WOS.BUSINESS_UNIT = WO.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN SFE_PRIORITY SP ON WO.WORK_ORDER = SP.WORK_ORDER AND WOS.BUSINESS_UNIT = SP.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN SFE_WORK_ORDER_PRIORITY SWOP ON SP.PRIORITY = SWOP.PRIORITY \n");
        sql.append("LEFT JOIN AC_IDS_BUM  ON AC_IDS_BUM.LOGINID =I.LOGINID \n");
        sql.append("LEFT JOIN AC_IDS ON AC_IDS_BUM.LOGINID = AC_IDS.LOGINID \n");
        sql.append("LEFT JOIN G_OPERATION_TO_SKILL GOS ON WOS.OPERATION_CODE =GOS.OPERATION_CODE AND WOS.BUSINESS_UNIT = GOS.BUSINESS_UNIT \n");
        sql.append(" WHERE AC_IDS_BUM.SUPERVISOR = :loginId AND WOS.BUSINESS_UNIT=:businessUnit \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            if ("3M".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE()) \n");
            } else if ("7D".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(DAY, -7, GETDATE()) \n");
            } else if ("24H".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(DAY, -1, GETDATE()) \n");
            } else if ("8H".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(HOUR, -8, GETDATE()) \n");
            } else {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE()) \n");
            }
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            if ("3M".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= ADD_MONTHS(SYSDATE, -3)  \n");
            } else if ("7D".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= SYSDATE - 7) \n");
            } else if ("24H".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= SYSDATE - 1) \n");
            } else if ("8H".equals(Interval)) {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= (SYSDATE -8/24) \n");
            } else {
                sql.append("AND I.CLOCK_IN_OUT_TIME >= ADD_MONTHS(SYSDATE, -3)  \n");
            }
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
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
            record.setSfePriority((Double) element[8]);
            record.setOrderQty((element[9] != null) ? new BigDecimal(((Number) element[9] ).toString() ) : BigDecimal.ZERO);
          //  this.orderQty = ( queryResult[3] != null ) ? new BigDecimal( ( (Number) queryResult[3] ).toString() ) : BigDecimal.ZERO;
            record.setStepOrderDesc((String) element[10]);
            record.setStepOrder((element[11] != null) ? ((BigDecimal) element[11]).longValue() : 0);
            record.setStepOrderSub((element[12] != null) ? ((BigDecimal) element[12]).longValue() : 0);
            record.setPrioritySequence((Long) element[13]);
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


