// LINT_TAG FE4DD57CC3197FD75472A6C3EA5E94D5DB7930CFF004342F60F090D475BD31A9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.ExternalClockData;
import com.tiptech.tipqadatamodel.domain.SfeClock;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SFEClockAPIRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockApiDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockRetDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockSubDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Repository( value = "SfeClockDAO" )
@Transactional
public class SfeClockDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( SfeClockDAO.class );

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UtilDAO utilDAO;

    public List<SfeClock> getSfeClock ( String loginid, String workOrder, String businessUnit, List securityGroups, String allTimeCharges ) {
        List<SfeClock> sfeClockList = new ArrayList<>();
        if("T".equals(allTimeCharges)) {
            StringBuilder sql = new StringBuilder();
            sql.append("SELECT DISTINCT SFE_CLOCK.CLOCK_SN, SFE_CLOCK.LOGINID, SFE_CLOCK.TRANSACT_TYPE, SFE_CLOCK.WORK_ORDER, SFE_CLOCK.OPERATION_CODE, SFE_CLOCK.STEP_ORDER, SFE_CLOCK.WORK_CENTER, SFE_CLOCK.CLOCK_IN_OUT_TIME, SFE_CLOCK.BUSINESS_UNIT, SFE_CLOCK.STEP_ORDER_SUB, SFE_CLOCK.LABOR_TYPE, SFE_CLOCK.REJECT_DOCUMENT, SFE_CLOCK.DEPT_NUM, SFE_CLOCK.SFE_CLOCK_PK, SFE_CLOCK.WORK_SHIFT, SFE_CLOCK.CLOCK_FROM_MACHINE\n" +
                    "FROM SFE_CLOCK\n" +
                    "LEFT JOIN SFE_PWADMIN on SFE_PWADMIN.SECURITY_GROUP IN (:securityGroups) \n" +
                    "AND SFE_PWADMIN.ALLOW_VIEW_ALL_WORK_ORDER_TIME='T'\n" +
                    "AND SFE_PWADMIN.BUSINESS_UNIT=:businessUnit\n" +
                    "LEFT JOIN AC_ID_SECGRP_REL on AC_ID_SECGRP_REL.SECURITY_GROUP IN (:securityGroups)\n" +
                    "WHERE SFE_CLOCK.WORK_ORDER=:workOrder\n" +
                    "AND AC_ID_SECGRP_REL.LOGINID = SFE_CLOCK.LOGINID\n" +
                    "ORDER BY CLOCK_IN_OUT_TIME");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameter("securityGroups", securityGroups);
            query.setParameter("workOrder", workOrder);
            query.setParameter("businessUnit", businessUnit);

            List<Object[]> resultList = query.list();

            for(Object[] element: resultList) {
                SfeClock record = new SfeClock(element);
                sfeClockList.add(record);
            }
        } else {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria( SfeClock.class );
            cr.add( Restrictions.eq( "workOrder", workOrder ) );
            cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
            if ( "F".equals( allTimeCharges ) ) {
                cr.add( Restrictions.eq( "loginid", loginid ) );
            }
            cr.addOrder( Order.asc( "clockInOutTime" ) );
            sfeClockList = cr.list();
        }
        return sfeClockList;
    }

    public List<SfeClockSubDTO> getSfeMultipleOperationClockWarningData(String loginId, String businessUnit, String transactType) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("Select DISTINCT\n");
        sb.append("sc.WORK_ORDER,\n");  //0
        sb.append("sc.OPERATION_CODE,\n");
        sb.append("sc.CLOCK_SN,\n");
        sb.append("sc.SFE_CLOCK_PK,\n"); //3
        sb.append("sc.STEP_ORDER,\n");
        sb.append("sc.STEP_ORDER_SUB,\n");
        sb.append("sc.BUSINESS_UNIT,\n");
        sb.append("gwoos.STEP_ORDER_DESC,\n"); //7
        sb.append(" sc.LOGINID,\n");
        sb.append(" sc.TRANSACT_TYPE,\n");
        sb.append(" sc.WORK_CENTER,\n");
        sb.append(" sc.CLOCK_IN_OUT_TIME,\n"); //11
        sb.append(" sc.LABOR_TYPE,\n");
        sb.append(" sc.REJECT_DOCUMENT,\n");
        sb.append(" sc.DEPT_NUM,\n");
        sb.append(" sc.WORK_SHIFT,\n");  //15
        sb.append(" sc.CLOCK_FROM_MACHINE\n");
        sb.append("FROM\n");
        sb.append("SFE_CLOCK sc\n");
        sb.append("JOIN G_WORK_ORDER_OPERATION_STEPS gwoos\n");
        sb.append("ON sc.WORK_ORDER = gwoos.WORK_ORDER\n");
        sb.append("AND sc.OPERATION_CODE = gwoos.OPERATION_CODE\n");
        sb.append("AND sc.STEP_ORDER = gwoos.STEP_ORDER\n");
        sb.append("AND sc.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB\n");
        sb.append("AND sc.BUSINESS_UNIT = gwoos.BUSINESS_UNIT\n");
        sb.append("WHERE sc.LOGINID = :loginId\n");
        sb.append("AND sc.BUSINESS_UNIT = :businessUnit\n");
        sb.append("AND sc.TRANSACT_TYPE = :transactType\n");
        sb.append("AND sc.CLOCK_SN = ( SELECT MAX(sc2.CLOCK_SN)\n");
        sb.append("FROM SFE_CLOCK sc2\n");
        sb.append("WHERE sc.LOGINID = sc2.LOGINID\n");
        sb.append("AND sc.BUSINESS_UNIT = sc2.BUSINESS_UNIT\n");
        sb.append("AND sc.WORK_ORDER = sc2.WORK_ORDER\n");
        sb.append("AND sc.OPERATION_CODE = sc2.OPERATION_CODE\n");
        sb.append("AND sc.STEP_ORDER = sc2.STEP_ORDER\n");
        sb.append("AND sc.STEP_ORDER_SUB = sc2.STEP_ORDER_SUB)\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("transactType", transactType);

        List<Object[]> queryResult = query.list();
        List<SfeClockSubDTO> sfeMultipleOperationClockWarningData = new ArrayList<>();
        if(queryResult != null && !queryResult.isEmpty()) {
            for(Object[] queryResponse : queryResult) {
                int i = 0;
                SfeClockSubDTO warningData = new SfeClockSubDTO();
                warningData.setWorkOrder((String) queryResponse[i++]);
                warningData.setOperationCode((String) queryResponse[i++]);
                warningData.setClockSn(queryResponse[i] != null ? ((BigDecimal)queryResponse[i]).longValue() : 0);
                i++;
                warningData.setSfeClockPk(queryResponse[i] != null ? ((BigDecimal)queryResponse[i]).longValue() : 0);
                i++;
                warningData.setStepOrder(queryResponse[i] != null ? ((BigDecimal)queryResponse[i]).longValue() : 0);
                i++;
                warningData.setStepOrderSub(queryResponse[i] != null ? ((BigDecimal)queryResponse[i]).longValue() : null);
                i++;
                warningData.setBusinessUnit((String) queryResponse[i++]);
                warningData.setStepOrderDesc((String) queryResponse[i++]);
                warningData.setLoginid((String) queryResponse[i++]);
                warningData.setTransactType((String) queryResponse[i++]);
                warningData.setWorkCenter((String) queryResponse[i++]);
                warningData.setClockInOutTime(queryResponse != null ? (Date) queryResponse[i] : null);
                i++;
                warningData.setLaborType((String) queryResponse[i++]);
                warningData.setRejectDocument((String) queryResponse[i++]);
                warningData.setDeptNum((String) queryResponse[i++]);
                warningData.setWorkShift((String) queryResponse[i++]);
                warningData.setClockFromMachine((String) queryResponse[i++]);
                sfeMultipleOperationClockWarningData.add(warningData);
            }
        }

        return sfeMultipleOperationClockWarningData;
    }

    public List<SfeClockSubDTO> getSfeClockData (String workOrder, String businessUnit, Long stepOrder, Long stepOrderSub) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT SFE_CLOCK.CLOCK_SN, SFE_CLOCK.LOGINID, SFE_CLOCK.TRANSACT_TYPE, SFE_CLOCK.WORK_ORDER, SFE_CLOCK.OPERATION_CODE, SFE_CLOCK.STEP_ORDER, SFE_CLOCK.WORK_CENTER, SFE_CLOCK.CLOCK_IN_OUT_TIME, SFE_CLOCK.BUSINESS_UNIT, SFE_CLOCK.STEP_ORDER_SUB, SFE_CLOCK.LABOR_TYPE, SFE_CLOCK.REJECT_DOCUMENT, SFE_CLOCK.DEPT_NUM, SFE_CLOCK.SFE_CLOCK_PK, SFE_CLOCK.WORK_SHIFT, SFE_CLOCK.CLOCK_FROM_MACHINE\n" +
                ", AC_IDS.FIRSTNAME\n" +
                ", AC_IDS.LASTNAME\n" +
                ", G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC\n" +
                "  FROM SFE_CLOCK \n" +
               " LEFT JOIN AC_IDS on AC_IDS.LOGINID = SFE_CLOCK.LOGINID\n" +
               " LEFT JOIN G_WORK_ORDER_OPERATION_STEPS on G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = SFE_CLOCK.WORK_ORDER\n"+
                "                                           AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = SFE_CLOCK.STEP_ORDER\n" +
                "                                           AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = SFE_CLOCK.STEP_ORDER_SUB\n" +
                "                                           AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = SFE_CLOCK.BUSINESS_UNIT\n" +
                "                                           AND G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV = (select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where   \n" +
                "                                                   GWOS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
                "                                                   AND GWOS.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
                "                                                   AND GWOS.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
                "                                                   AND GWOS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT) \n");
        sql.append(" where SFE_CLOCK.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" and SFE_CLOCK.WORK_ORDER = :workOrder \n");

        if(stepOrder != null) {
            sql.append(" and SFE_CLOCK.STEP_ORDER = :stepOrder \n");
        }
        if(stepOrderSub != null) {
            sql.append(" and SFE_CLOCK.STEP_ORDER_SUB = :stepOrderSub");
        }
        sql.append(" order by CLOCK_IN_OUT_TIME desc ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);

        if(stepOrder != null) {
            query.setParameter("stepOrder", stepOrder);
        }
        if(stepOrderSub != null) {
            query.setParameter("stepOrderSub", stepOrderSub);
        }

        List<SfeClockSubDTO> sfeClockList = new ArrayList<>();

        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            SfeClockSubDTO record = new SfeClockSubDTO(element);
            sfeClockList.add(record);
        }

        return sfeClockList;
    }

    public List<SfeClockApiDTO> getSfeClockApiData (SFEClockAPIRequestDTO req) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT SFE_CLOCK.CLOCK_SN, SFE_CLOCK.LOGINID, SFE_CLOCK.TRANSACT_TYPE, SFE_CLOCK.WORK_ORDER, SFE_CLOCK.OPERATION_CODE, SFE_CLOCK.STEP_ORDER, SFE_CLOCK.WORK_CENTER, SFE_CLOCK.CLOCK_IN_OUT_TIME, SFE_CLOCK.BUSINESS_UNIT, SFE_CLOCK.STEP_ORDER_SUB, SFE_CLOCK.LABOR_TYPE, SFE_CLOCK.REJECT_DOCUMENT, SFE_CLOCK.DEPT_NUM, SFE_CLOCK.SFE_CLOCK_PK, SFE_CLOCK.WORK_SHIFT, SFE_CLOCK.CLOCK_FROM_MACHINE\n" +
                ", TM_PERSONNEL.PERSONNEL_ID\n" +
                ", G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE\n" +
                "  FROM SFE_CLOCK \n" +
                "    LEFT JOIN TM_PERSONNEL on TM_PERSONNEL.LOGINID = SFE_CLOCK.LOGINID and TM_PERSONNEL.PISN in (SELECT MAX(PISN) from TM_PERSONNEL GROUP BY LOGINID)\n" +
                " LEFT JOIN G_WORK_ORDERS on G_WORK_ORDERS.WORK_ORDER = SFE_CLOCK.WORK_ORDER and G_WORK_ORDERS.BUSINESS_UNIT = SFE_CLOCK.BUSINESS_UNIT\n" +
                " LEFT JOIN G_WORK_ORDER_OPERATION_STEPS on " +
                " G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = SFE_CLOCK.WORK_ORDER " +
                " and G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = SFE_CLOCK.STEP_ORDER " +
                " and G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = SFE_CLOCK.STEP_ORDER_SUB " +
                " and G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV <= G_WORK_ORDERS.ROUTE_REV " +
                " and G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = SFE_CLOCK.BUSINESS_UNIT ");
        sql.append(" where SFE_CLOCK.BUSINESS_UNIT = :businessUnit ");

        if(!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            sql.append(" and SFE_CLOCK.WORK_ORDER = :workOrder ");
        }

        sql.append(" and SFE_CLOCK.CLOCK_IN_OUT_TIME >= :startDate ");

        if(req.getEndDate() != null) {
            sql.append(" and SFE_CLOCK.CLOCK_IN_OUT_TIME < :endDate ");
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());
        if(!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());
        }

        if(req.getStartDate() != null) {
            query.setParameter("startDate", req.getStartDate());
        } else {
            Date currentDate = utilDAO.getCurrentUTCDate();
            LocalDateTime localDateTime = currentDate.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();
            localDateTime = localDateTime.minusHours(24);
            Date currentDateMinus24Hours = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());
            query.setParameter("startDate", currentDateMinus24Hours);
        }

        if(req.getEndDate() != null) {
            query.setParameter("endDate", dateUtils.addDay(req.getEndDate(), 1));
        }

        List<SfeClockApiDTO> sfeClockList = new ArrayList<>();

        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            SfeClockApiDTO record = new SfeClockApiDTO(element);
            sfeClockList.add(record);
        }

        return sfeClockList;
    }
    
    public Boolean saveSfeClockRecord ( SfeClock sfeClockRecord, Session session ) throws Exception {
        ZNextId zNextIdSfeClock = null;
        if ( sfeClockRecord.getClockSn() == 0 ) {
            zNextIdSfeClock = getNext( "SFE_CLOCK", sfeClockRecord.getBusinessUnit(), "CLOCK_SN" );
            sfeClockRecord.setClockSn( zNextIdSfeClock.getNextId() );
        }
        session.save( sfeClockRecord );
        return true;
    }

    public Boolean saveSfeClockRecord ( SfeClock sfeClockRecord ) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdSfeClock = null;
        if ( sfeClockRecord.getClockSn() == 0 ) {
            zNextIdSfeClock = getNext( "SFE_CLOCK", sfeClockRecord.getBusinessUnit(), "CLOCK_SN" );
            sfeClockRecord.setClockSn( zNextIdSfeClock.getNextId() );
        }

        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            
            saveSfeClockRecord( sfeClockRecord, session );
            
            tx.commit();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    //TODO this will eventually have to deal with multiple logged on/off work orders
    public SfeClock getClockState ( String loginid, String businessUnit ) {
        StringBuilder sb = new StringBuilder( 1048 );
        sb.append( "SELECT * \n" );
        sb.append( "FROM SFE_CLOCK \n" );
        sb.append( "WHERE LOGINID = :loginId \n" );
        sb.append( "AND BUSINESS_UNIT = :busUnit \n" );
        sb.append( "AND CLOCK_SN = (SELECT MAX(CLOCK_SN) FROM SFE_CLOCK WHERE LOGINID = :loginId AND BUSINESS_UNIT = :busUnit) \n" );
        
        // Session session = sessionFactory.openSession();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( SfeClock.class );
        query.setParameter( "busUnit", businessUnit );
        query.setParameter( "loginId", loginid );
        
        SfeClock result = (SfeClock) query.uniqueResult();
        
        return result;
    }

    public SfeClock getClockState ( String loginid, String businessUnit, String workOrder, String operationCode, Long stepOrder, Long stepOrderSub ) {
        Session session = sessionFactory.getCurrentSession();
        return getClockState(session, loginid, businessUnit, workOrder, operationCode, stepOrder, stepOrderSub);
    }

    public SfeClock getClockState ( Session session, String loginid, String businessUnit, String workOrder, String operationCode, Long stepOrder, Long stepOrderSub ) {
        StringBuilder sb = new StringBuilder( 1048 );
        sb.append( "SELECT * \n" );
        sb.append( "FROM SFE_CLOCK \n" );
        sb.append( "WHERE LOGINID = :loginId \n" );
        sb.append( "AND BUSINESS_UNIT = :busUnit \n" );
        sb.append( "AND WORK_ORDER = :workOrder \n" );
        sb.append( "AND STEP_ORDER = :stepOrder \n" );
        sb.append( "AND STEP_ORDER_SUB = :stepOrderSub \n" );
        sb.append( "AND OPERATION_CODE = :operationCode \n" );
        sb.append( "AND CLOCK_SN = (SELECT MAX(CLOCK_SN) FROM SFE_CLOCK WHERE LOGINID = :loginId AND BUSINESS_UNIT = :busUnit AND WORK_ORDER = :workOrder AND STEP_ORDER = :stepOrder AND STEP_ORDER_SUB = :stepOrderSub AND OPERATION_CODE = :operationCode) \n" );

        //Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( SfeClock.class );
        query.setParameter( "busUnit", businessUnit );
        query.setParameter( "loginId", loginid );
        query.setParameter( "workOrder", workOrder );
        query.setParameter( "stepOrder", stepOrder );
        query.setParameter( "stepOrderSub", stepOrderSub );
        query.setParameter( "operationCode", operationCode );
        List<SfeClock> result = query.list();
        if(!result.isEmpty()) {
            return result.get(0);
        } else {
            return null;
        }
    }

    public boolean getClockOnOrOffStateForOperation ( String workOrder, String operationCode, String stepOrder, String stepOrderSub, String businessUnit, String loginid ) {
        boolean clockOn = false;
        StringBuilder sb = new StringBuilder( 1048 );
        sb.append( "SELECT COUNT (*) AS CLOCKED_ON_COUNT\n"
                + "  FROM SFE_CLOCK\n"
                + " WHERE     (WORK_ORDER = :workOrder)\n"
                + "       AND (OPERATION_CODE = :operationCode)\n"
                + "       AND (STEP_ORDER = :stepOrder)\n"
                + "       AND (STEP_ORDER_SUB = :stepOrderSub)\n"
                + "       AND (BUSINESS_UNIT = :businessUnit)\n"
                + "       AND (LOGINID = :loginId)\n"
                + "       AND (TRANSACT_TYPE = 'I')" );
        // Session session = sessionFactory.openSession();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "workOrder", workOrder );
        query.setParameter( "operationCode", operationCode );
        query.setParameter( "stepOrder", new Long( stepOrder ) );
        query.setParameter( "stepOrderSub", new Long( stepOrderSub ) );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "loginId", loginid );
        long clockOnCount = ( (Number) query.uniqueResult() ).longValue();

        StringBuilder sb2 = new StringBuilder( 1048 );
        sb2.append( "SELECT COUNT (*) AS CLOCKED_OFF_COUNT\n"
                + "  FROM SFE_CLOCK\n"
                + " WHERE     (WORK_ORDER = :workOrder)\n"
                + "       AND (OPERATION_CODE = :operationCode)\n"
                + "       AND (STEP_ORDER = :stepOrder)\n"
                + "       AND (STEP_ORDER_SUB = :stepOrderSub)\n"
                + "       AND (BUSINESS_UNIT = :businessUnit)\n"
                + "       AND (LOGINID = :loginId)\n"
                + "       AND (TRANSACT_TYPE = 'O')" );
        NativeQuery query2 = session.createNativeQuery( sb2.toString() );
        query2.setParameter( "workOrder", workOrder );
        query2.setParameter( "operationCode", operationCode );
        query2.setParameter( "stepOrder", new Long( stepOrder ) );
        query2.setParameter( "stepOrderSub", new Long( stepOrderSub ) );
        query2.setParameter( "businessUnit", businessUnit );
        query2.setParameter( "loginId", loginid );
        long clockOffCount = ( (Number) query2.uniqueResult() ).longValue();
        if ( !isNull( clockOnCount ) && !isNull( clockOffCount ) ) {
            clockOn = clockOnCount > clockOffCount;
        }
        return clockOn;
    }
    
    public List<SfeClockSubDTO> getClockedInForWOStep(String busUnit, String wo, String opCode, Long step, Long stepSub, String machine, String allowAllWorkOrderTime, String loginId, List securityGroups) {
        List<SfeClockSubDTO> sfeClockList = new ArrayList<>();
        if("F".equals(allowAllWorkOrderTime)) {
            StringBuilder sql = new StringBuilder();
            sql.append(" SELECT SFE_CLOCK.CLOCK_SN, SFE_CLOCK.LOGINID, SFE_CLOCK.TRANSACT_TYPE, SFE_CLOCK.WORK_ORDER, SFE_CLOCK.OPERATION_CODE, SFE_CLOCK.STEP_ORDER, SFE_CLOCK.WORK_CENTER, SFE_CLOCK.CLOCK_IN_OUT_TIME, SFE_CLOCK.BUSINESS_UNIT, SFE_CLOCK.STEP_ORDER_SUB, SFE_CLOCK.LABOR_TYPE, SFE_CLOCK.REJECT_DOCUMENT, SFE_CLOCK.DEPT_NUM, SFE_CLOCK.SFE_CLOCK_PK, SFE_CLOCK.WORK_SHIFT, SFE_CLOCK.CLOCK_FROM_MACHINE\n" +
                    ", AC_IDS.FIRSTNAME\n" +
                    ", AC_IDS.LASTNAME\n" +
                    ", G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC\n" +
                    "  FROM SFE_CLOCK \n" +
                    " LEFT JOIN AC_IDS on AC_IDS.LOGINID = SFE_CLOCK.LOGINID\n" +
                    " LEFT JOIN G_WORK_ORDER_OPERATION_STEPS on G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = SFE_CLOCK.WORK_ORDER\n" +
                    "                                           AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = SFE_CLOCK.STEP_ORDER\n" +
                    "                                           AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = SFE_CLOCK.STEP_ORDER_SUB\n" +
                    "                                           AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = SFE_CLOCK.BUSINESS_UNIT\n" +
                    "                                           AND G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV = (select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where   \n" +
                    "                                                   GWOS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
                    "                                                   AND GWOS.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
                    "                                                   AND GWOS.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
                    "                                                   AND GWOS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT)\n" +
                    " LEFT JOIN SFE_PWADMIN ON SFE_PWADMIN.SECURITY_GROUP IN ('SUPERUSER') \n" +
                    "AND SFE_PWADMIN.ALLOW_VIEW_ALL_WORK_ORDER_TIME='T'\n" +
                    "AND SFE_PWADMIN.BUSINESS_UNIT=:busUnit\n" +
                    "WHERE SFE_CLOCK.LOGINID=:loginId\n" +
                    "AND SFE_CLOCK.BUSINESS_UNIT=:busUnit \n" +
                    "AND SFE_CLOCK.WORK_ORDER=:workOrder\n" +
                    "AND SFE_CLOCK.CLOCK_SN IN (SELECT MAX(CLOCK_SN) FROM SFE_CLOCK WHERE BUSINESS_UNIT=:busUnit \n" +
                    "AND LOGINID=:loginId\n" +
                    "AND WORK_ORDER=:workOrder\n ");
            if (!StringHelper.isNullorEmpty(opCode)) {
                sql.append("    AND OPERATION_CODE = :operationCode \n");
            }
            if (step != null) {
                sql.append("    AND STEP_ORDER = :step \n");
            }
            if (stepSub != null) {
                sql.append("    AND STEP_ORDER_SUB = :stepSub \n");
            }
            sql.append("    GROUP BY LOGINID, WORK_ORDER");
            sql.append(", OPERATION_CODE ");
            sql.append(", STEP_ORDER");
            sql.append(", STEP_ORDER_SUB");
            sql.append(") \n");
            sql.append("AND SFE_CLOCK.BUSINESS_UNIT = :busUnit \n");
            sql.append("AND SFE_CLOCK.TRANSACT_TYPE = 'I' \n");
            if (StringUtils.isNotEmpty(machine)) {
                sql.append("AND SFE_CLOCK.CLOCK_FROM_MACHINE = :machine \n");
            }

            logger.debug(sql.toString());

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery( sql.toString() );

            query.setParameter("busUnit", busUnit);
            query.setParameter("workOrder", wo);
            query.setParameter("loginId", loginId);

            if (!StringHelper.isNullorEmpty(opCode)) {
                query.setParameter("operationCode", opCode);
            }
            if (step != null) {
                query.setParameter("step", step);
            }
            if (stepSub != null) {
                query.setParameter("stepSub", stepSub);
            }
            if (StringUtils.isNotEmpty(machine)) {
                query.setParameter("machine", machine);
            }

            List<Object[]> resultList = query.list();

            for(Object[] element: resultList) {
                SfeClockSubDTO record = new SfeClockSubDTO(element);
                sfeClockList.add(record);
            }
        } else {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN,"securityGroup", securityGroups));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
            List<AcIdSecgrpRel> users = queryList(AcIdSecgrpRel.class, conditions);
            for(AcIdSecgrpRel user : users) {
                StringBuilder sql = new StringBuilder();
                sql.append(" SELECT SFE_CLOCK.CLOCK_SN, SFE_CLOCK.LOGINID, SFE_CLOCK.TRANSACT_TYPE, SFE_CLOCK.WORK_ORDER, SFE_CLOCK.OPERATION_CODE, SFE_CLOCK.STEP_ORDER, SFE_CLOCK.WORK_CENTER, SFE_CLOCK.CLOCK_IN_OUT_TIME, SFE_CLOCK.BUSINESS_UNIT, SFE_CLOCK.STEP_ORDER_SUB, SFE_CLOCK.LABOR_TYPE, SFE_CLOCK.REJECT_DOCUMENT, SFE_CLOCK.DEPT_NUM, SFE_CLOCK.SFE_CLOCK_PK, SFE_CLOCK.WORK_SHIFT, SFE_CLOCK.CLOCK_FROM_MACHINE\n" +
                        ", AC_IDS.FIRSTNAME\n" +
                        ", AC_IDS.LASTNAME\n" +
                        ", G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC\n" +
                        "  FROM SFE_CLOCK \n" +
                        " LEFT JOIN AC_IDS on AC_IDS.LOGINID = SFE_CLOCK.LOGINID\n" +
                        " LEFT JOIN G_WORK_ORDER_OPERATION_STEPS on G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = SFE_CLOCK.WORK_ORDER\n" +
                        "                                           AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = SFE_CLOCK.STEP_ORDER\n" +
                        "                                           AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = SFE_CLOCK.STEP_ORDER_SUB\n" +
                        "                                           AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = SFE_CLOCK.BUSINESS_UNIT\n" +
                        "                                           AND G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV = (select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where   \n" +
                        "                                                   GWOS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
                        "                                                   AND GWOS.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
                        "                                                   AND GWOS.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
                        "                                                   AND GWOS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT)\n" +
                        " LEFT JOIN SFE_PWADMIN ON SFE_PWADMIN.SECURITY_GROUP IN ('SUPERUSER') \n" +
                        "AND SFE_PWADMIN.ALLOW_VIEW_ALL_WORK_ORDER_TIME='T'\n" +
                        "AND SFE_PWADMIN.BUSINESS_UNIT=:busUnit\n" +
                        "WHERE SFE_CLOCK.LOGINID=:loginId\n" +
                        "AND SFE_CLOCK.BUSINESS_UNIT=:busUnit \n" +
                        "AND SFE_CLOCK.WORK_ORDER=:workOrder\n" +
                        "AND SFE_CLOCK.CLOCK_SN IN (SELECT MAX(CLOCK_SN) FROM SFE_CLOCK WHERE BUSINESS_UNIT=:busUnit \n" +
                        "AND LOGINID=:loginId\n" +
                        "AND WORK_ORDER=:workOrder\n");
                if (!StringHelper.isNullorEmpty(opCode)) {
                    sql.append("    AND OPERATION_CODE = :operationCode \n");
                }
                if (step != null) {
                    sql.append("    AND STEP_ORDER = :step \n");
                }
                if (stepSub != null) {
                    sql.append("    AND STEP_ORDER_SUB = :stepSub \n");
                }
                sql.append("    GROUP BY LOGINID, WORK_ORDER");
                sql.append(", OPERATION_CODE ");
                sql.append(", STEP_ORDER");
                sql.append(", STEP_ORDER_SUB");
                sql.append(") \n");
                sql.append("AND SFE_CLOCK.BUSINESS_UNIT = :busUnit \n");
                sql.append("AND SFE_CLOCK.TRANSACT_TYPE = 'I' \n");
                if (StringUtils.isNotEmpty(machine)) {
                    sql.append("AND SFE_CLOCK.CLOCK_FROM_MACHINE = :machine \n");
                }

                logger.debug(sql.toString());

                Session session = sessionFactory.getCurrentSession();
                NativeQuery query = session.createNativeQuery( sql.toString() );

                query.setParameter("busUnit", busUnit);
                query.setParameter("workOrder", wo);
                query.setParameter("loginId", user.getLoginid());

                if (!StringHelper.isNullorEmpty(opCode)) {
                    query.setParameter("operationCode", opCode);
                }
                if (step != null) {
                    query.setParameter("step", step);
                }
                if (stepSub != null) {
                    query.setParameter("stepSub", stepSub);
                }
                if (StringUtils.isNotEmpty(machine)) {
                    query.setParameter("machine", machine);
                }

                List<Object[]> resultList = query.list();

                for(Object[] element: resultList) {
                    SfeClockSubDTO record = new SfeClockSubDTO(element);
                    sfeClockList.add(record);
                }
            }
        }
        return sfeClockList;
    }

    public List<ExternalClockData> getExternalClockedInData(String loginId, String businessUnit, String allTimeCharges) {
        List<QueryCondition> conditions = new ArrayList<>();
        if ( "F".equals( allTimeCharges ) ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "transactType", "I"));
        conditions.add(new QueryCondition(ConditionType.EQ, "clockedOut", "F"));
        conditions.add(new QueryCondition(ConditionType.NE, "timeChargeType", "L"));
        return queryList(ExternalClockData.class, conditions);
    }

    public List<SfeClockRetDTO> getSfeClockDataForCurrentLoggedInUser(String loginId, String businessUnit, List securityGroups, String allTimeCharges) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<SfeClockRetDTO> sfeClockData = new ArrayList<>();
        if("T".equals( allTimeCharges )) {
            if(securityGroups != null && !securityGroups.isEmpty()) {
                StringBuilder sql = new StringBuilder();
                sql.append("SELECT sfec.* FROM SFE_CLOCK sfec\n" +
                        "WHERE sfec.LOGINID IN (\n" +
                        "    SELECT AC_IDS.LOGINID FROM AC_IDS\n" +
                        "    JOIN AC_ID_SECGRP_REL ON AC_IDS.LOGINID = AC_ID_SECGRP_REL.LOGINID AND AC_ID_SECGRP_REL.BUSINESS_UNIT = :businessUnit\n" +
                        "    JOIN SFE_PWADMIN ON SFE_PWADMIN.SECURITY_GROUP = AC_ID_SECGRP_REL.SECURITY_GROUP AND SFE_PWADMIN.BUSINESS_UNIT = AC_ID_SECGRP_REL.BUSINESS_UNIT\n" +
                        "    WHERE SFE_PWADMIN.ALLOW_VIEW_ALL_WORK_ORDER_TIME = 'T'\n" +
                        "    AND SFE_PWADMIN.SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL WHERE LOGINID = :loginId AND BUSINESS_UNIT = :businessUnit))\n" +
                        "AND sfec.CLOCK_SN = (SELECT MAX(sc.CLOCK_SN) FROM SFE_CLOCK sc WHERE sc.WORK_ORDER = sfec.WORK_ORDER AND sc.LOGINID = sfec.LOGINID AND sc.STEP_ORDER = sfec.STEP_ORDER AND sc.STEP_ORDER_SUB = sfec.STEP_ORDER_SUB AND sc.BUSINESS_UNIT = sfec.BUSINESS_UNIT)\n" +
                        "AND sfec.TRANSACT_TYPE = 'I'\n" +
                        "AND sfec.BUSINESS_UNIT = :businessUnit");
                logger.debug(sql.toString());

                Session session = sessionFactory.getCurrentSession();
                NativeQuery query = session.createNativeQuery( sql.toString() );
                query.setParameter("businessUnit", businessUnit);
                query.setParameter("loginId", loginId);

                List<Object[]> resultList = query.getResultList();
                for(Object[] element : resultList) {
                    SfeClockRetDTO record = new SfeClockRetDTO(element);
                    sfeClockData.add(record);
                }
            }
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "transactType", "I"));
            List<SfeClock> allClockData = queryList(SfeClock.class, conditions);
            HashMap<String, List<String>> filteredClockData = new HashMap<>();
            for(SfeClock data : allClockData) {
                if(filteredClockData.get(data.getLoginid()) == null) {
                    List<String> workOrderList = new ArrayList<>();
                    workOrderList.add(data.getWorkOrder());
                    filteredClockData.put(data.getLoginid(), workOrderList);
                } else {
                    List<String> dataList = filteredClockData.get(data.getLoginid());
                    if(!dataList.contains(data.getWorkOrder())) {
                        filteredClockData.get(data.getLoginid()).add(data.getWorkOrder());
                    }
                }
            }

            for(HashMap.Entry<String, List<String>> entry : filteredClockData.entrySet()) {
                String curLoginId = entry.getKey();
                List<String> workOrders = entry.getValue();
                for(String workOrder : workOrders) {
                    StringBuilder sql = new StringBuilder();
                    sql.append("SELECT SFE_CLOCK.CLOCK_SN, SFE_CLOCK.LOGINID, SFE_CLOCK.TRANSACT_TYPE, SFE_CLOCK.WORK_ORDER, SFE_CLOCK.OPERATION_CODE, SFE_CLOCK.STEP_ORDER, SFE_CLOCK.WORK_CENTER, SFE_CLOCK.CLOCK_IN_OUT_TIME, SFE_CLOCK.BUSINESS_UNIT, SFE_CLOCK.STEP_ORDER_SUB, SFE_CLOCK.LABOR_TYPE, SFE_CLOCK.REJECT_DOCUMENT, SFE_CLOCK.DEPT_NUM, SFE_CLOCK.SFE_CLOCK_PK, SFE_CLOCK.WORK_SHIFT, SFE_CLOCK.CLOCK_FROM_MACHINE\n" +
                            "FROM SFE_CLOCK\n" +
                            "WHERE SFE_CLOCK.BUSINESS_UNIT=:businessUnit\n" +
                            "AND SFE_CLOCK.LOGINID=:loginId\n" +
                            "AND SFE_CLOCK.WORK_ORDER=:workOrder\n" +
                            "AND SFE_CLOCK.CLOCK_SN=(SELECT MAX(sfe.CLOCK_SN) FROM SFE_CLOCK sfe WHERE\n" +
                            "sfe.BUSINESS_UNIT=:businessUnit\n" +
                            "AND sfe.LOGINID=:loginId\n" +
                            "AND sfe.WORK_ORDER=:workOrder)\n" +
                            "AND SFE_CLOCK.TRANSACT_TYPE= 'I';");

                    Session session = sessionFactory.getCurrentSession();
                    NativeQuery query = session.createNativeQuery( sql.toString() );
                    query.setParameter("businessUnit", businessUnit);
                    query.setParameter("loginId", curLoginId);
                    query.setParameter("workOrder", workOrder);

                    List<Object[]> resultList = query.getResultList();
                    for(Object[] element : resultList) {
                        SfeClockRetDTO record = new SfeClockRetDTO(element);
                        sfeClockData.add(record);
                    }
                }
            }
        }
        return sfeClockData;
    }

    public ExternalClockData getExternalClockedInData(String loginId, String businessUnit, String workOrder, Long stepOrder, Long stepOrderSub, String timeChargeType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "transactType", "I"));
        conditions.add(new QueryCondition(ConditionType.EQ, "clockedOut", "F"));
        if (!StringHelper.isNullorEmpty(workOrder)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        }
        if (!isNull(stepOrder)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        }
        if (!isNull(stepOrderSub)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        }
        if (!StringHelper.isNullorEmpty(timeChargeType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "timeChargeType", timeChargeType));
        }
        return querySingle(ExternalClockData.class, conditions);
    }

    public List<ExternalClockData> getExternalClockDataOffline(String loginid, String businessUnit, boolean isFromLaborCronSchedule) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!isFromLaborCronSchedule) {
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "externalClockDataPk"));
        return queryList(ExternalClockData.class, conditions, orders);
    }

    public boolean setLockOnExternalClockRecord(long externalClockDataPk) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(512);
        sql.append("UPDATE EXTERNAL_CLOCK_DATA SET IS_LOCKED = 'T' \n");
        sql.append("WHERE IS_LOCKED = 'F' \n");
        sql.append("AND EXTERNAL_CLOCK_DATA_PK = :externalClockDataPk ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("externalClockDataPk", externalClockDataPk);

        boolean isSuccess = query.executeUpdate() > 0;
        return isSuccess;
    }

    public boolean releaseLockOnExternalClockRecord(long externalClockDataPk) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(512);
        sql.append("UPDATE EXTERNAL_CLOCK_DATA SET IS_LOCKED = 'F' \n");
        sql.append("WHERE IS_LOCKED = 'T' \n");
        sql.append("AND EXTERNAL_CLOCK_DATA_PK = :externalClockDataPk ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("externalClockDataPk", externalClockDataPk);

        boolean isSuccess = query.executeUpdate() > 0;
        return isSuccess;
    }

    public List<SfeClock> getClockedInRecordsForClockedOutUser(String loginId, Date clockoutTime, String businessUnit) {
        StringBuilder sb = new StringBuilder( 1048 );
        sb.append(" SELECT \n");
        sb.append(" CLOCK_SN, LOGINID, TRANSACT_TYPE, WORK_ORDER, OPERATION_CODE, \n");
        sb.append(" STEP_ORDER, WORK_CENTER, CLOCK_IN_OUT_TIME, BUSINESS_UNIT, STEP_ORDER_SUB, \n");
        sb.append(" LABOR_TYPE, REJECT_DOCUMENT, DEPT_NUM, SFE_CLOCK_PK, WORK_SHIFT, CLOCK_FROM_MACHINE \n");
        sb.append(" FROM SFE_CLOCK sc \n");
        sb.append(" WHERE sc.TRANSACT_TYPE = 'I' \n");
        sb.append(" AND sc.LOGINID = :loginId \n");
        sb.append(" AND sc.BUSINESS_UNIT = :businessUnit \n");
        sb.append(" AND sc.CLOCK_IN_OUT_TIME < :clockoutTime \n");
        sb.append(" AND sc.CLOCK_SN = ( \n");
        sb.append(" SELECT MAX(CLOCK_SN) FROM SFE_CLOCK sc2 \n");
        sb.append(" 	WHERE sc.LOGINID = sc2.LOGINID  \n");
        sb.append(" 	AND sc.BUSINESS_UNIT = sc2.BUSINESS_UNIT  \n");
        sb.append(" 	AND sc.WORK_ORDER = sc2.WORK_ORDER \n");
        sb.append(" 	AND sc.OPERATION_CODE = sc2.OPERATION_CODE  \n");
        sb.append(" 	AND sc.STEP_ORDER = sc2.STEP_ORDER  \n");
        sb.append(" 	AND sc.STEP_ORDER_SUB = sc2.STEP_ORDER_SUB \n");
        sb.append(" 	GROUP BY LOGINID, BUSINESS_UNIT, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB ) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("clockoutTime", clockoutTime);
        query.setParameter("businessUnit", businessUnit);

        List<SfeClock> sfeClockList = new ArrayList<>();
        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            SfeClock record = new SfeClock(element);
            sfeClockList.add(record);
        }
        return sfeClockList;
    }

    public List<ExternalClockData> getClockedInExternalClockDataForLaborDataCron(String loginId, String businessUnit, Date clockoutTime) {
        StringBuilder sql = new StringBuilder( 1048 );
        sql.append(" SELECT * FROM EXTERNAL_CLOCK_DATA ecd  \n");
        sql.append(" WHERE ecd.TRANSACT_TYPE = 'I' \n");
        sql.append(" AND ecd.LOGINID = :loginId \n");
        sql.append(" AND ecd.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" AND ecd.CLOCK_IN_OUT_TIME < :clockoutTime \n");
        sql.append(" AND ecd.R_STATUS = 'A' \n");
        sql.append(" AND ecd.EXTERNAL_CLOCK_DATA_PK IN ( \n");
        sql.append(" SELECT MAX(EXTERNAL_CLOCK_DATA_PK) FROM EXTERNAL_CLOCK_DATA ecd2 \n");
        sql.append(" 	WHERE ecd.LOGINID = ecd2.LOGINID  \n");
        sql.append(" 	AND ecd.BUSINESS_UNIT = ecd2.BUSINESS_UNIT  \n");
        sql.append(" 	AND ecd.WORK_ORDER = ecd2.WORK_ORDER  \n");
        sql.append(" 	AND (ecd.OPERATION_CODE = ecd2.OPERATION_CODE OR ecd.OPERATION_CODE IS NULL)  \n");
        sql.append(" 	AND ecd.STEP_ORDER = ecd2.STEP_ORDER  \n");
        sql.append(" 	AND ecd.STEP_ORDER_SUB = ecd2.STEP_ORDER_SUB  \n");
        sql.append(" 	GROUP BY LOGINID, BUSINESS_UNIT, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB )\n");
        sql.append(" ORDER BY ecd.EXTERNAL_CLOCK_DATA_PK \n");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(ExternalClockData.class);
        query.setParameter("loginId", loginId);
        query.setParameter("clockoutTime", clockoutTime);
        query.setParameter("businessUnit", businessUnit);

        List<ExternalClockData> externalClockDataList = query.list();
        return externalClockDataList;
    }
}
