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
    String Interval = "3M";
    public List<SFEDashboardOperatorDataDTO> getSFEDashboardOperatorList(String loginId, String businessUnit, String interval) {
        List<SFEDashboardOperatorDataDTO> operatorList = null;
//        try {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        Interval = interval;
        sql.append("SELECT LOGINID,OPERATOR_NAME, OPERATION_CODE, WORK_ORDER, PART_NUMBER, CLOCK_IN_OUT_TIME, STEP_ORDER, STEP_ORDER_SUB, DURATION, STANDARD, PERCENTDATA FROM ( \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("select s.LOGINID, AI.FIRSTNAME + ' ' + AI.LASTNAME as OPERATOR_NAME,S.OPERATION_CODE, \n");
            sql.append("S.WORK_ORDER,GWO.PART_NUMBER, ISNULL(S.CLOCK_OUT_TIME, S.CLOCK_IN_TIME) AS CLOCK_IN_OUT_TIME, S.STEP_ORDER,S.STEP_ORDER_SUB, \n");
            sql.append("ISNULL(DATEDIFF(minute, s.CLOCK_IN_TIME,s.CLOCK_OUT_TIME),0) AS DURATION ,\n");
            sql.append("ISNULL(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("CASE WHEN ISNULL(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST((ISNULL(DATEDIFF(minute, s.CLOCK_IN_TIME,s.CLOCK_OUT_TIME),0)/(ISNULL(W.OPERATION_HOURS,0) * 60))*100 AS DECIMAL(10,2)) end AS PERCENTDATA, \n");
            sql.append("ROW_NUMBER() OVER(PARTITION BY S.LOGINID ORDER BY ISNULL(S.CLOCK_OUT_TIME, S.CLOCK_IN_TIME) DESC) AS RNK \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("select s.LOGINID, AI.FIRSTNAME || ' ' || AI.LASTNAME as OPERATOR_NAME,S.OPERATION_CODE, \n");
            sql.append("S.WORK_ORDER,GWO.PART_NUMBER, COALESCE(S.CLOCK_OUT_TIME, S.CLOCK_IN_TIME) AS CLOCK_IN_OUT_TIME, S.STEP_ORDER,S.STEP_ORDER_SUB, \n");
            sql.append("NVL(((S.CLOCK_OUT_TIME - S.CLOCK_IN_TIME)*1440),0) AS DURATION ,\n");
            sql.append("COALESCE(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("CASE WHEN COALESCE(W.OPERATION_HOURS,0) = 0 then 0 else \n");
            sql.append("CAST(((((S.CLOCK_OUT_TIME - S.CLOCK_IN_TIME)*1440)/COALESCE(W.OPERATION_HOURS*60,0)) * 100) AS DECIMAL(10,2)) end AS PERCENTDATA,  \n");
           // sql.append("ROW_NUMBER() OVER(PARTITION BY S.LOGINID ORDER BY NULLIF(S.CLOCK_OUT_TIME, S.CLOCK_IN_TIME) DESC) AS RNK \n");
            sql.append("ROW_NUMBER() OVER(PARTITION BY S.LOGINID ORDER BY S.CLOCK_OUT_TIME  DESC) AS RNK \n");
        }
               sql.append("FROM G_WORK_ORDER_OPERATION_STEPS w \n");
               sql.append("inner join ( \n");
               sql.append("SELECT I.LoginId, I.Work_Order, I.Operation_Code, I.step_order,I.STEP_ORDER_SUB,I.CLOCK_IN_TIME, O.CLOCK_OUT_TIME FROM \n");
               sql.append("(select LoginId, Work_Order, Operation_Code, step_order,STEP_ORDER_SUB,Min(CLOCK_IN_OUT_TIME) AS CLOCK_IN_TIME \n");
               sql.append("FROM SFE_CLOCK \n");
               sql.append("WHERE TRANSACT_TYPE = 'I' and BUSINESS_UNIT=:businessUnit \n");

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
               sql.append("GROUP BY LOGINID,Work_Order, Operation_Code,step_order,STEP_ORDER_SUB) I \n");
               sql.append("FULL OUTER JOIN \n");
               sql.append("(select LoginId, Work_Order, Operation_Code, step_order, STEP_ORDER_SUB,Max(CLOCK_IN_OUT_TIME) AS CLOCK_OUT_TIME \n");
               sql.append("FROM SFE_CLOCK \n");
               sql.append("WHERE TRANSACT_TYPE = 'O' and BUSINESS_UNIT=:businessUnit   \n");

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

        sql.append("GROUP BY LOGINID,Work_Order, Operation_Code,step_order,STEP_ORDER_SUB) O ON I.LOGINID = O.LOGINID \n");
        sql.append("AND I.WORK_ORDER=O.WORK_ORDER AND I.OPERATION_CODE=O.OPERATION_CODE and I.step_order=O.step_order) s \n");
        sql.append("on w.WORK_ORDER = s.WORK_ORDER and w.OPERATION_CODE = s.OPERATION_CODE and w.STEP_ORDER=s.STEP_ORDER \n");
        sql.append("LEFT OUTER join AC_IDS AI on AI.LOGINID = s.LOGINID \n");
        sql.append("LEFT OUTER JOIN G_WORK_ORDERS GWO ON GWO.WORK_ORDER = S.WORK_ORDER \n");
        sql.append("LEFT OUTER join AC_IDS_BUM AIB on AIB.LOGINID = s.LOGINID \n");
        sql.append("WHERE AIB.SUPERVISOR= :loginId ) X \n");
        sql.append("WHERE X.RNK=1 \n");
        sql.append("ORDER BY LOGINID \n");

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
        sql.append("SELECT s.*,w.OPERATION_HOURS,  \n");
        if(ConnectionStats.USED_DATABASE.equals (ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("DATEDIFF(minute, s.CLOCK_IN_TIME,s.CLOCK_OUT_TIME) AS DURATION , \n");
            sql.append("ISNULL(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when ISNULL(W.OPERATION_HOURS,0) = 0 then 0 else \n ");
            sql.append("CAST((DATEDIFF(minute, s.CLOCK_IN_TIME,s.CLOCK_OUT_TIME)/(ISNULL(W.OPERATION_HOURS,0) * 60))*100 AS DECIMAL(10,2)) end \n");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {     ;
            sql.append("NVL(((S.CLOCK_OUT_TIME - S.CLOCK_IN_TIME)*1440),0) AS DURATION ,\n");
            sql.append("COALESCE(W.OPERATION_HOURS,0) * 60 AS STANDARD, \n");
            sql.append("case when COALESCE(W.OPERATION_HOURS,0) = 0 then 0 else \n ");
            //sql.append("CAST((DATEDIFF(minute, s.CLOCK_IN_TIME,s.CLOCK_OUT_TIME)/(ISNULL(W.OPERATION_HOURS,0) * 60))*100 AS DECIMAL(10,2)) end \n");
            sql.append("CAST(((((S.CLOCK_OUT_TIME - S.CLOCK_IN_TIME)*1440)/COALESCE(W.OPERATION_HOURS*60,0)) * 100) AS DECIMAL(10,2)) end AS PERCENTDATA  \n");
        }
                sql.append("from G_WORK_ORDER_OPERATION_STEPS w \n");
                sql.append(" inner join ( \n");
                sql.append("SELECT I.LoginId, I.Work_Order, I.Operation_Code, I.step_order,I.CLOCK_IN_TIME, O.CLOCK_OUT_TIME FROM \n");
                sql.append("(select LoginId, Work_Order, Operation_Code, step_order,Min(CLOCK_IN_OUT_TIME) AS CLOCK_IN_TIME \n");
                sql.append("FROM SFE_CLOCK \n");
                sql.append("WHERE TRANSACT_TYPE = 'I' and BUSINESS_UNIT=:businessUnit \n");
                        //" CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE()) \n");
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
                sql.append("GROUP BY LOGINID,Work_Order, Operation_Code,step_order) I \n");
                sql.append(" FULL OUTER JOIN \n");
                sql.append("(select LoginId, Work_Order, Operation_Code, step_order, Max(CLOCK_IN_OUT_TIME) AS CLOCK_OUT_TIME \n");
                sql.append(" FROM SFE_CLOCK \n");
                sql.append(" WHERE TRANSACT_TYPE = 'O' and BUSINESS_UNIT=:businessUnit  \n");
                      //  " CLOCK_IN_OUT_TIME >= DATEADD(MONTH, -3, GETDATE()) \n");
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
                sql.append("GROUP BY LOGINID,Work_Order, Operation_Code,step_order) O ON I.LOGINID = O.LOGINID \n");
                sql.append(" AND I.WORK_ORDER=O.WORK_ORDER AND I.OPERATION_CODE=O.OPERATION_CODE and I.step_order=O.step_order) s \n");
                sql.append(" on w.WORK_ORDER = s.WORK_ORDER and w.OPERATION_CODE = s.OPERATION_CODE and w.STEP_ORDER=s.STEP_ORDER \n");
                sql.append("WHERE S.LOGINID = :loginId \n");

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


