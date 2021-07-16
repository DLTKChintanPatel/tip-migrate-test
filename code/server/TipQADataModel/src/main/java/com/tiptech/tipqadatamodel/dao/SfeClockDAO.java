// LINT_TAG 854026E1D1A7B03259979AF227265C6554505913403B9EC084CC45F569016C84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SfeClock;
import com.tiptech.tipqadatamodel.domain.ZNextId;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import com.tiptech.tipqadatamodel.dto.SFEClockAPIRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockApiDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockSubDTO;
import com.tiptech.tipqadatamodel.dto.SfeMultipleOperationClockOnWarningDTO;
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

    public List<SfeClock> getSfeClock ( String loginid, String workOrder, String businessUnit, String allTimeCharges ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( SfeClock.class );
        cr.add( Restrictions.eq( "workOrder", workOrder ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        if ( "F".equals( allTimeCharges ) ) {
            cr.add( Restrictions.eq( "loginid", loginid ) );
        }
        cr.addOrder( Order.asc( "clockInOutTime" ) );
        List<SfeClock> sfeClockList = cr.list();
        return sfeClockList;
    }

    public List<SfeMultipleOperationClockOnWarningDTO> getSfeMultipleOperationClockWarningData(String loginId, String businessUnit, String transactType) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("Select\n");
        sb.append("sc.WORK_ORDER,\n");  //0
        sb.append("sc.OPERATION_CODE,\n");
        sb.append("sc.CLOCK_SN,\n");
        sb.append("sc.SFE_CLOCK_PK,\n"); //3
        sb.append("sc.STEP_ORDER,\n");
        sb.append("sc.STEP_ORDER_SUB,\n");
        sb.append("sc.BUSINESS_UNIT,\n");
        sb.append("gwoos.STEP_ORDER_DESC\n"); //7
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
        List<SfeMultipleOperationClockOnWarningDTO> sfeMultipleOperationClockWarningData = new ArrayList<>();
        if(queryResult != null && !queryResult.isEmpty()) {
            for(Object[] queryResponse : queryResult) {
                int i = 0;
                SfeMultipleOperationClockOnWarningDTO warningData = new SfeMultipleOperationClockOnWarningDTO();
                warningData.setWorkOrder((String) queryResponse[i++]);
                warningData.setOperationCode((String) queryResponse[i++]);
                warningData.setClockSn(queryResponse[i] != null ? ((BigDecimal)queryResponse[i]).longValue() : 0L);
                i++;
                warningData.setSfeClockPk(queryResponse[i] != null ? ((BigDecimal)queryResponse[i]).longValue() : 0L);
                i++;
                warningData.setStepOrder(queryResponse[i] != null ? ((BigDecimal)queryResponse[i]).longValue() : null);
                i++;
                warningData.setStepOrderSub(queryResponse[i] != null ? ((BigDecimal)queryResponse[i]).longValue() : null);
                i++;
                warningData.setBusinessUnit((String) queryResponse[i++]);
                warningData.setStepOrderDesc((String) queryResponse[i++]);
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
                "  FROM SFE_CLOCK \n" +
               " LEFT JOIN AC_IDS on AC_IDS.LOGINID = SFE_CLOCK.LOGINID\n" );
        sql.append(" where SFE_CLOCK.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" and SFE_CLOCK.WORK_ORDER = :workOrder \n");
        sql.append(" and SFE_CLOCK.STEP_ORDER = :stepOrder \n");
        sql.append(" and SFE_CLOCK.STEP_ORDER_SUB = :stepOrderSub");
        sql.append(" order by CLOCK_IN_OUT_TIME desc ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);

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
            Date currentDate = utilDAO.getDBCurrentDate();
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
        sfeClockRecord.setClockInOutTime( utilDAO.getDBCurrentDate(session));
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
        sfeClockRecord.setClockInOutTime( dateUtils.getCurrentDBDate() );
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
    
    public List<SfeClock> getClockedInForWOStep(String busUnit, String wo, String opCode, long step, Long stepSub, String machine) {
        List<SfeClock> result = null;
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * \n");
        sql.append("FROM SFE_CLOCK \n");
        sql.append("WHERE CLOCK_SN IN \n");
        sql.append("   (SELECT MAX(CLOCK_SN) \n");
        sql.append("    FROM SFE_CLOCK \n");
        sql.append("    WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("    AND WORK_ORDER = :workOrder \n");
        sql.append("    AND OPERATION_CODE = :operationCode \n");
        sql.append("    AND STEP_ORDER = :step \n");
        if (stepSub != null) {
            sql.append("    AND STEP_ORDER_SUB = :stepSub \n");
        }
        sql.append("    GROUP BY LOGINID, WORK_ORDER, OPERATION_CODE, STEP_ORDER");
        if (stepSub != null) {
            sql.append(", STEP_ORDER_SUB");
        }
        sql.append(") \n");
        sql.append("AND BUSINESS_UNIT = :busUnit \n");
        sql.append("AND TRANSACT_TYPE = 'I' \n");
        if (StringUtils.isNotEmpty(machine)) {
            sql.append("AND CLOCK_FROM_MACHINE = :machine \n");
        }
        
        logger.debug(sql.toString());
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.addEntity(SfeClock.class);
        
        query.setParameter("busUnit", busUnit);
        query.setParameter("workOrder", wo);
        query.setParameter("operationCode", opCode);
        query.setParameter("step", step);
        if (stepSub != null) {
            query.setParameter("stepSub", stepSub);
        }
        if (StringUtils.isNotEmpty(machine)) {
            query.setParameter("machine", machine);
        }
        result = query.list();
        if (result == null) {
            result = new ArrayList<>();
        }
        return result;
    }

}
