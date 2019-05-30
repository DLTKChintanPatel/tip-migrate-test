// LINT_TAG 8DD98A9903914F1C0E1E9588DF0CBB2BED71F67E3EC2790A3A48940A66E6970E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostSerialAssignments;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSerialAssignAudit;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransCurrAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.SnTransHistAudit;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GSerialAssignDTO;
import com.tiptech.tipqadatamodel.dto.OperationStepDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SnTransSnDTO;
import com.tiptech.tipqadatamodel.dto.TraceElementQueryResponseObj;
import com.tiptech.tipqadatamodel.dto.TraceElementStatusQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.Random;
import static java.util.Objects.isNull;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Rich
 */
@Repository( value = "SnProcDAO" )
@Transactional
public class SnProcDAO extends BaseDAO {

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private SnUpperLevelDAO snUpperLevelDAO;
    
    @Autowired
    private ProjectAccess projectAccess;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    final static Logger logger = LogManager.getLogger( SnProcDAO.class );

    public SnSetup getSnSetup ( String businessUnit ) {
//        Session session = sessionFactory.getCurrentSession();
//        StringBuilder sb = new StringBuilder( 200 );
//        sb.append( "SELECT * " );
//        sb.append( "from SN_SETUP  " );
//        sb.append( "where (BUSINESS_UNIT = :BUSINESS_UNIT)  " );
//        sb.append( "and SNSETUP_SN = (select Max(SNSETUP_SN)  " );
//        sb.append( "        	      from SN_SETUP  " );
//        sb.append( "		     where BUSINESS_UNIT = :BUSINESS_UNIT) " );
//
//        SQLQuery query = session.createSQLQuery( sb.toString() );
//        query.addEntity( SnSetup.class );
//        query.setParameter( "BUSINESS_UNIT", businessUnit );
//        SnSetup snSetup = (SnSetup) query.uniqueResult();
//        return snSetup;

        // DDD: added hibernate query to get SN_SETUP_EXT data in the POJO class object. If this fails talk to DDD
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnSetup.class);
        Projection proj = Projections.max("snsetupSn");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(SnSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("snsetupSn", maxRevisionQuery));
        SnSetup result = (SnSetup) cr.uniqueResult();
        return result;
    }

    public SnTransCurr getSnTransCurr ( SnProcRequestDTO aRequest, String dfltReAsgnOpcde, String serialnum ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( SnTransCurr.class );

        if ( !isNullorEmpty( serialnum ) ) {
            cr.add( Restrictions.eq( "serialnum", serialnum ) );
            if ( Objects.equals( dfltReAsgnOpcde, aRequest.getOperationCode() ) ) {
                cr.add( Restrictions.eq( "partNumber", aRequest.getComponentPart() ) );
            } else {
                cr.add( Restrictions.eq( "partNumber", aRequest.getPartNumber() ) );
            }
        } else {
            if ( !isNullorEmpty( aRequest.getWorkOrder() ) ) {
                cr.add( Restrictions.eq( "workOrder", aRequest.getWorkOrder() ) );
            } else {
                cr.add( Restrictions.or( Restrictions.isNull( "workOrder" ), Restrictions.eq( "workOrder", "" ) ) );
                if ( !isNullorEmpty( aRequest.getHeatCode() ) ) {
                    cr.add( Restrictions.eq( "heatCode", aRequest.getHeatCode() ) );
                } else {
                    cr.add( Restrictions.or( Restrictions.isNull( "heatCode" ), Restrictions.eq( "heatCode", "" ) ) );
                }
                if ( !isNullorEmpty( aRequest.getDateCode() ) ) {
                    cr.add( Restrictions.eq( "dateCode", aRequest.getHeatCode() ) );
                } else {
                    cr.add( Restrictions.or( Restrictions.isNull( "dateCode" ), Restrictions.eq( "dateCode", "" ) ) );
                }
                if ( !isNullorEmpty( aRequest.getLotCode() ) ) {
                    cr.add( Restrictions.eq( "lotCode", aRequest.getLotCode() ) );
                } else {
                    cr.add( Restrictions.or( Restrictions.isNull( "lotCode" ), Restrictions.eq( "lotCode", "" ) ) );
                }
                if ( !isNullorEmpty( aRequest.getTraceCode() ) ) {
                    cr.add( Restrictions.eq( "traceCode", aRequest.getTraceCode() ) );
                } else {
                    cr.add( Restrictions.or( Restrictions.isNull( "traceCode" ), Restrictions.eq( "traceCode", "" ) ) );
                }
            }
            cr.add( Restrictions.or( Restrictions.isNull( "serialnum" ), Restrictions.eq( "serialnum", "" ) ) );
            cr.add( Restrictions.eq( "partNumber", aRequest.getPartNumber() ) );
        }
        cr.add( Restrictions.eq( "businessUnit", aRequest.getBusinessUnit() ) );
        return (SnTransCurr) cr.uniqueResult();
    }
    
    private void setSnTransCurrDefault( SnTransCurr snTransCurr ) throws Exception {
        if ( snTransCurr.getRStatus() == null ) {
            snTransCurr.setRStatus( "A" );
        }
        if ( snTransCurr.getFromHost() == null ) {
            snTransCurr.setFromHost( "F" );
        }
        if ( snTransCurr.getReworkStep() == null ) {
            snTransCurr.setReworkStep( "F" );
        }
        if ( snTransCurr.getUidConfirmed() == null ) {
            snTransCurr.setUidConfirmed( "F" );
        }
        if ( snTransCurr.getOpControlInspection() == null ) {
            snTransCurr.setOpControlInspection( "F" );
        }
        if ( snTransCurr.getOpControlManufacturing() == null ) {
            snTransCurr.setOpControlManufacturing( "F" );
        }
        if ( snTransCurr.getOpControlOsp() == null ) {
            snTransCurr.setOpControlOsp( "F" );
        }
        snTransCurr.setDateModified( dateUtils.getCurrentDBDate() );
        snTransCurr.setOpdatetime( snTransCurr.getDateModified() );
    }
    
    public SnTransCurr saveSnTransCurr ( SnTransCurr snTransCurr, Session session, String user ) throws Exception {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        ZNextId zNextId = null;
        snTransCurr.setRevision( snTransCurr.getRevision() + 1L );
        snTransCurr.setWhoModified( user );
        
        setSnTransCurrDefault( snTransCurr );
        
        if ( snTransCurr.getSnsn() == 0 ) {
            zNextId = getNext( "SN_TRANS_CURR", snTransCurr.getBusinessUnit(), "SNSN" );
            snTransCurr.setSnsn( zNextId.getNextId() );
            snTransCurr.setRevision( 1 );
        }
        
        session.saveOrUpdate( snTransCurr );
        session.flush();

        SnTransCurr savedCurr = getSnTranCurrRecord(snTransCurr.getPartNumber(), snTransCurr.getSerialnum(), snTransCurr.getBusinessUnit(), session);
        
        SnTransCurrAudit snTransCurrAudit = new SnTransCurrAudit();
        PropertyHelper.copyProperties( savedCurr, snTransCurrAudit );
        snTransCurrAudit.setSnTransCurrPk( savedCurr.getSnTransCurrPk() );
        session.save( snTransCurrAudit );
        session.flush();
        return savedCurr;
    }

    public SnTransSnDTO saveSnTransCurr ( SnTransCurr snTransCurr, SnProcRequestDTO aRequest ) throws Exception {
        SnTransSnDTO response = new SnTransSnDTO();
        Session session = sessionFactory.getCurrentSession();
        ZNextId zNextId = null;
        snTransCurr.setRevision( snTransCurr.getRevision() + 1L );
        snTransCurr.setWhoModified( "system" );
        
        setSnTransCurrDefault( snTransCurr );
        
        if ( snTransCurr.getSnsn() == 0 ) {
            zNextId = getNext( "SN_TRANS_CURR", snTransCurr.getBusinessUnit(), "SNSN" );
            snTransCurr.setSnsn( zNextId.getNextId() );
            snTransCurr.setRevision( 1 );
        }

        try {
            session.saveOrUpdate( snTransCurr );
            response.setSnTransCurrSn( snTransCurr.getSnsn() );
            response.setRevision( snTransCurr.getRevision() );
        } catch ( Throwable e ) {
            throw e;
        }
        try {
            SnTransCurrAudit snTransCurrAudit = new SnTransCurrAudit();
            PropertyHelper.copyProperties( snTransCurr, snTransCurrAudit );
            snTransCurrAudit.setSnTransCurrPk( snTransCurr.getSnTransCurrPk() );
            session.save( snTransCurrAudit );
        } catch ( Throwable e ) {
            logger.error( "Error saving Sn Trans Curr audit trail", e );
        }

        // rjw 6/18/18 : writes to SnTransCurr should always write to SnTransHist
        //  Need this for unassignSerialNumbersFromWO
        try {
            SnTransHist snTransHist = new SnTransHist();
            PropertyHelper.copyProperties( snTransCurr, snTransHist );
            snTransHist.setOperation( snTransCurr.getLastOperation() );
            snTransHist.setPartRev( snTransCurr.getPartRevision() );
            snTransHist.setDefectnum( "0" );
            snTransHist.setRetestInsp( snTransCurr.getReworkStep() );
            
            if(aRequest != null){
                snTransHist.setOperation(aRequest.getOperationCode());
                snTransHist.setOpcodeRevision(aRequest.getOpCodeRevision());
                snTransHist.setDateCodeQuantity(aRequest.getDateCodeQuantity());
                snTransHist.setDefectnum(aRequest.getDefectCode());
                snTransHist.setDefectQty(aRequest.getDefectQty());
                snTransHist.setRetestInsp(aRequest.getReinspect() != null && aRequest.getReinspect() ? "T" : "F");
                snTransHist.setAttachmentGrp(aRequest.getAttachmentGrp());
                snTransHist.setIsAttachmentRevised(aRequest.isIsAttachmentRevised() ? "T" : "F");
                snTransHist.setFailureSn(aRequest.getFailureSn());
                snTransHist.setFailureGrouping(aRequest.getFailureGrouping());
                snTransHist.setFailureParent(aRequest.getFailureParent());
                snTransHist.setInspectPartRevision(aRequest.getInspectionPartRev());
                snTransHist.setSnPopupType(aRequest.getSnPopupType());
                snTransHist.setCustomPopRevision(aRequest.getCustomPopupRevision());
                snTransHist.setComponent(aRequest.getComponentPart());
                snTransHist.setDateCode(aRequest.getDateCode());
                snTransHist.setHeatCode(aRequest.getHeatCode());
                snTransHist.setLotCode(aRequest.getLotCode());
                snTransHist.setTraceCode(aRequest.getTraceCode());
                snTransHist.setOperresp(aRequest.getOperator());  
                snTransHist.setDesignate(aRequest.getDesignate());
                snTransHist.setCompvend(aRequest.getCompVend());
                snTransHist.setSiteCode(aRequest.getSiteCode());
                snTransHist.setPartRev(aRequest.getPartRevision());
                
               // snTransHist.setLineQty(0L); //TODO : Buy off Quantity NC was not developed for GE. Hence defaulting it to Zero.
                if (aRequest.getOpControlInspection() != null && !"".equals(aRequest.getOpControlInspection())) {
                    snTransHist.setOpControlInspection(aRequest.getOpControlInspection());
                }
                snTransHist.setTransHistMtsn(aRequest.getTransHistMtsn());
            }
            response.setSnTransHistSn(saveSnTransHist(snTransHist));

        } catch ( Throwable e ) {
            throw e;
        }
        return response;
    }
    
    public Long saveSnTransHist ( SnTransHist snTransHist ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        
        return saveSnTransHist( snTransHist, session );
    }

    public Long saveSnTransHist ( SnTransHist snTransHist, Session session ) throws Exception {
        Long response = new Long( 0 );

        if ( snTransHist.getIsTextRevised() == null ) {
            snTransHist.setIsTextRevised( "F" );
        }
        if ( snTransHist.getIsAttachmentRevised() == null ) {
            snTransHist.setIsAttachmentRevised( "F" );
        }
        if ( snTransHist.getTransHistMtsn() == null ) {
            snTransHist.setTransHistMtsn( 0L );
        }
        if ( snTransHist.getQueTimeHrs() == null ) {
            snTransHist.setQueTimeHrs( 0L );
        }
        if ( snTransHist.getDefectQty() == null ) {
            snTransHist.setDefectQty( 0L );
        }
        if ( snTransHist.getFailureSn() == null ) {
            snTransHist.setFailureSn( 0L );
        }
        if ( snTransHist.getFailureGrouping() == null ) {
            snTransHist.setFailureGrouping( 0L );
        }
        if ( snTransHist.getFailureParent() == null ) {
            snTransHist.setFailureParent( 0L );
        }
        if ( snTransHist.getEssSetNumber() == null ) {
            snTransHist.setEssSetNumber( 0L );
        }
        if ( snTransHist.getEssSetPosition() == null ) {
            snTransHist.setEssSetPosition( 0L );
        }
        if ( snTransHist.getEssSessionSn() == null ) {
            snTransHist.setEssSessionSn( 0L );
        }
        if ( snTransHist.getCustomPopRevision() == null ) {
            snTransHist.setCustomPopRevision( 0L );
        }

        ZNextId zNextId = getNext( "SN_TRANS_HIST", snTransHist.getBusinessUnit(), "SNSN" );
        snTransHist.setSnsn( zNextId.getNextId() );
        
        session.save( snTransHist );

        SnTransHistAudit snTransHistAudit = new SnTransHistAudit();
        PropertyHelper.copyProperties( snTransHist, snTransHistAudit );

        session.save( snTransHistAudit );
        
        response = snTransHist.getSnsn();
        return response;
    }

    public SnTransHist getRecentSNTransactionFromHistSerialized ( String workOrder, String operation, Long stepOrder, Long stepOrderSub, String serialNum, String businessUnit ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( SnTransHist.class );
        cr.add( Restrictions.eq( "workOrder", workOrder ) );
        cr.add( Restrictions.eq( "operation", operation ) );
        cr.add( Restrictions.eq( "stepOrder", stepOrder ) );
        cr.add( Restrictions.eq( "stepOrderSub", stepOrderSub ) );
        cr.add( Restrictions.eq( "serialnum", serialNum ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.addOrder( Order.desc( "dateModified" ) );

        List<SnTransHist> snTransHist = cr.list();

        if ( !snTransHist.isEmpty() ) {
            return snTransHist.get( 0 );
        } else {
            return null;
        }
    }

    public SnTransHist getRecentSNTransactionFromHistNonSerialized ( String workOrder, String operation, Long stepOrder, Long stepOrderSub, String businessUnit ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( SnTransHist.class );
        cr.add( Restrictions.eq( "workOrder", workOrder ) );
        cr.add( Restrictions.eq( "operation", operation ) );
        cr.add( Restrictions.eq( "stepOrder", stepOrder ) );
        cr.add( Restrictions.eq( "stepOrderSub", stepOrderSub ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.addOrder( Order.desc( "dateModified" ) );

        List<SnTransHist> snTransHist = cr.list();

        if ( !snTransHist.isEmpty() ) {
            return snTransHist.get( 0 );
        } else {
            return null;
        }
    }

    public List<OperationStepDTO> getNextOperations ( SnProcRequestDTO aRequest, String overrideWorkOrder ) {
        Session session = sessionFactory.getCurrentSession();
        String workOrder;
        long revision = 0;

        if ( isNullorEmpty( overrideWorkOrder ) ) {
            workOrder = aRequest.getWorkOrder();
        } else {
            workOrder = overrideWorkOrder;
        }

        StringBuilder sb = new StringBuilder( 300 );
        sb.append( "select ROUTE_REV from G_WORK_ORDERS " );
        sb.append( " where (WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT) " );
        SQLQuery query = session.createSQLQuery( sb.toString() );
        query.setParameter( "WORK_ORDER", workOrder );
        query.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
//        BigDecimal rev  = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal rev = new BigDecimal( result.toString() );
        if ( rev != null ) {
            revision = rev.longValue();
        }

        sb.setLength( 0 );
        sb.append( "select op.STEP_SN, op.OPERATION_CODE, op.STEP_ORDER, op.STEP_ORDER_SUB " );
        sb.append( "from G_WORK_ORDER_OPERATION_STEPS op " );
        sb.append( "where STEP_SN in ( " );
        sb.append( "  select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos " );
        sb.append( "    where (WORK_ORDER = :WORK_ORDER) " );
        sb.append( "    and ((ALT_OPERATION IS NULL) or (ALT_OPERATION in ('N', ''))) " );
        sb.append( "    and (BUSINESS_UNIT = :BUSINESS_UNIT) " );
        sb.append( "    and (ROUTE_REV <= " ).append( revision ).append( ") " );  // couldn't get this to bind as a param... why?
        sb.append( "    group by GROUP_ID) " );
        sb.append( "and (BUSINESS_UNIT = :BUSINESS_UNIT) and (R_STATUS = 'A') " );
        sb.append( "order by STEP_ORDER, STEP_ORDER_SUB " );

        SQLQuery opQuery = session.createSQLQuery( sb.toString() );
        opQuery.setParameter( "WORK_ORDER", workOrder );
        opQuery.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
        //Execute query and get response:
        List<Object[]> queryResponseList = opQuery.list();
        //Convert query response to return type:
        List<OperationStepDTO> response = new ArrayList();
        for ( Object[] queryResponse : queryResponseList ) {
            response.add( new OperationStepDTO( queryResponse ) );
        }

//        query.addEntity(GWorkOrderOperationSteps.class);
//        query.setParameter("WORK_ORDER", workOrder);
//        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
//        query.setParameter("ROUTE_REV", revision);
//        List<GWorkOrderOperationSteps> operationSteps = query.list();
        return response;
    }

    /**
     * This method validates if the provided serial number value is valid by
     * checking the G_SERIAL_ASSIGN table. It also uses the SnUniqueOrSnPn flag
     * to perform a check using part number if the flag has a value of P.
     *
     * @param serialNum
     * @param partNumber
     * @param businessUnit
     * @param snSetUpSnUniqueOrSnPn
     * @return True or False
     */
    public boolean gSerialAssignExists (
            String serialNum,
            String partNumber,
            String businessUnit,
            String snSetUpSnUniqueOrSnPn ) {

        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder( 200 );
        sql.append( " SELECT G_SERIAL_ASSIGN_PK FROM G_SERIAL_ASSIGN " );
        sql.append( " WHERE (SERIALNUM = :SERIALNUM) and BUSINESS_UNIT = :BUSINESS_UNIT " );
//        if ("P".equals(snSetUpSnUniqueOrSnPn)) {
        sql.append( " AND PART_NUMBER = :PART_NUMBER" );
//        }
        SQLQuery query = session.createSQLQuery( sql.toString() );
        query.setParameter( "SERIALNUM", serialNum );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
//        if ("P".equals(snSetUpSnUniqueOrSnPn)) {
        query.setParameter( "PART_NUMBER", partNumber );
//        }
        Object pk = (Number) query.uniqueResult();
        return ( pk != null );
    }

    public Boolean assignQtyExceedOrderQty ( SnProcRequestDTO aRequest, String dfltUnAsgnOpCde ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder( 200 );
        sql.append( "SELECT Count(*) as TotalCount FROM G_SERIAL_ASSIGN " );
        sql.append( "where (WORK_ORDER = :WORK_ORDER) and (PART_NUMBER = :PART_NUMBER) " );
        if ( !isNullorEmpty( dfltUnAsgnOpCde ) ) {
            sql.append( "AND LAST_OPERATION = :LAST_OPERATION " );
        }
        sql.append( " and (BUSINESS_UNIT = :BUSINESS_UNIT) " );

        SQLQuery query = session.createSQLQuery( sql.toString() );
        query.setParameter( "WORK_ORDER", aRequest.getWorkOrder() );
        query.setParameter( "PART_NUMBER", aRequest.getPartNumber() );
        if ( !isNullorEmpty( dfltUnAsgnOpCde ) ) {
            query.setParameter( "LAST_OPERATION", dfltUnAsgnOpCde );
        }
        query.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
        BigDecimal totalCount = BigDecimal.ZERO;
        Object[] o = (Object[]) query.uniqueResult();
        if ( o != null ) {
            totalCount = new BigDecimal( ( (Number) o[0] ).toString() );
        }

        sql.setLength( 0 );
        sql.append( "select order_qty from g_work_orders " );
        sql.append( "where WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT " );
        query = session.createSQLQuery( sql.toString() );
        query.setParameter( "WORK_ORDER", aRequest.getWorkOrder() );
        query.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
        BigDecimal orderQty = BigDecimal.ZERO;
        o = (Object[]) query.uniqueResult();
        if ( o != null ) {
            orderQty = new BigDecimal( ( (Number) o[0] ).toString() );
        }

        return ( totalCount.compareTo( orderQty ) <= 0 );
    }

    public boolean isAssetManaged ( SnProcRequestDTO aRequest ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder( 200 );
        sql.append( "Select MANAGE_BY_ASSET_NUMBER from G_ITEM_MASTER " );
        sql.append( "where (PART_NUMBER = :PART_NUMBER) and (BUSINESS_UNIT = :BUSINESS_UNIT) " );

        SQLQuery query = session.createSQLQuery( sql.toString() );
        query.setParameter( "PART_NUMBER", aRequest.getPartNumber() );
        query.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
        String manageByAsset = (String) query.uniqueResult();
        return "T".equals( manageByAsset );
    }

    public long getAssetId ( SnProcRequestDTO aRequest ) {
        Session session = sessionFactory.getCurrentSession();
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit( aRequest.getBusinessUnit() );
        int lowerLimit = businessUnit.getStartingAssetNumber().intValue();
        int upperLimit = businessUnit.getEndingAssetNumber().intValue();
        Object[] o;
        long result = 0;
        Random random = new Random();
        boolean found = false;

        StringBuilder sql = new StringBuilder( 200 );
        sql.append( "Select ASSET_NUMBER from G_SERIAL_ASSIGN_AUDIT " );
        sql.append( "where (ASSET_NUMBER = :ASSET_NUMBER) " );
        sql.append( "and (BUSINESS_UNIT = :BUSINESS_UNIT) " );
        SQLQuery query = session.createSQLQuery( sql.toString() );

        for ( int i = 0; i < 20; i++ ) {
            result = random.nextInt( upperLimit ) + lowerLimit;
            query.setParameter( "ASSET_NUMBER", i );
            query.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
            o = (Object[]) query.uniqueResult();
            if ( o == null ) {
                found = true;
                break;
            }
        };

        if ( !found ) {
            aRequest.setMessage( " Current Lower Limit: " + lowerLimit
                    + " Current Upper Limit: " + upperLimit );
            result = 0L;
        }
        return result;
    }

    public long getMaxRev ( SnProcRequestDTO aRequest, String serialnum ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder( 200 );
        sql.append( "Select max(REVISION) as MaxRev from G_SERIAL_ASSIGN_AUDIT " );
        sql.append( "where (SERIALNUM = :SERIALNUM) " );
        sql.append( "and (PART_NUMBER = :PART_NUMBER) " );
        sql.append( "and (BUSINESS_UNIT = :BUSINESS_UNIT) " );
        SQLQuery query = session.createSQLQuery( sql.toString() );
        query.setParameter( "SERIALNUM", serialnum );
        query.setParameter( "PART_NUMBER", aRequest.getPartNumber() );
        query.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
        Long rev = (Long) query.uniqueResult();
        long response = ( isNull( rev ) ) ? 1 : rev + 1;

        return response;
    }

    public long getMaxRev ( GSerialAssign gSerialAssign ) {
        return getMaxRev( gSerialAssign.getSerialnum(), gSerialAssign.getPartNumber(), gSerialAssign.getBusinessUnit() );
    }

    public long getMaxRev ( String serialNumber, String partNumber, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( GSerialAssignAudit.class );
        cr.add( Restrictions.eq( "partNumber", partNumber ) );
        cr.add( Restrictions.eq( "serialnum", serialNumber ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.setProjection( Projections.max( "revision" ) );

        Long maxRev = (Long) cr.uniqueResult();
        long response = ( isNull( maxRev ) ) ? 1 : maxRev + 1;
        return response;
    }

    public GSerialAssign getGSerialAssign ( SnProcRequestDTO aRequest, String serialnum ) {
        return getGSerialAssignRecord( serialnum, aRequest.getPartNumber(), aRequest.getBusinessUnit() );
    }

    public GSerialAssign getGSerialAssignRecord ( String serialnum, String partNumber, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( GSerialAssign.class );
        ca.add( Restrictions.eq( "businessUnit", businessUnit ) );
        ca.add( Restrictions.eq( "serialnum", serialnum ) );
        ca.add( Restrictions.eq( "partNumber", partNumber ) );
        GSerialAssign records = (GSerialAssign) ca.uniqueResult();
        return records;
    }

    public List<GSerialAssign> getGSerialAssignRecordsForPartSerialAndBUCombination ( String partNumber, String serialNumber, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria( GSerialAssign.class );
        cr.add( Restrictions.eq( "partNumber", partNumber ) );
        cr.add( Restrictions.eq( "serialnum", serialNumber ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );

        List<GSerialAssign> gSerialAssign = cr.list();
        return gSerialAssign;
    }
    
    public void saveGSerialAssign( GSerialAssign gSerialAssign, boolean updateRev, Session session, String user ) throws Exception {
        gSerialAssign.setWhoModified( user );
        gSerialAssign.setDateModified( dateUtils.getCurrentDBDate() );
        gSerialAssign.setOpdatetime( gSerialAssign.getDateModified() );
        if ( gSerialAssign.getAssignRevision() == null ) {
            gSerialAssign.setAssignRevision( "A" );
        }
        if ( gSerialAssign.getIsCustSnAttachmentRevised() == null ) {
            gSerialAssign.setIsCustSnAttachmentRevised( "F" );
        }
        if ( gSerialAssign.getIsCustSnTextRevised() == null ) {
            gSerialAssign.setIsCustSnTextRevised( "F" );
        }

        if ( updateRev ) {
            gSerialAssign.setRevision( getMaxRev( gSerialAssign ) );
        };
        
        session.saveOrUpdate( gSerialAssign );

        GSerialAssignAudit gSerialAssignAudit = new GSerialAssignAudit();
        BeanUtils.copyProperties( gSerialAssign, gSerialAssignAudit, PropertyHelper.getNullPropertyNames( gSerialAssign ) );
        session.saveOrUpdate( gSerialAssignAudit );

    }

    public void saveGSerialAssign ( GSerialAssign gSerialAssign, boolean updateRev ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        gSerialAssign.setWhoModified( "system" );
        gSerialAssign.setDateModified( dateUtils.getCurrentDBDate() );
        gSerialAssign.setOpdatetime( gSerialAssign.getDateModified() );
        if ( gSerialAssign.getAssignRevision() == null ) {
            gSerialAssign.setAssignRevision( "A" );
        }
        if ( gSerialAssign.getIsCustSnAttachmentRevised() == null ) {
            gSerialAssign.setIsCustSnAttachmentRevised( "F" );
        }
        if ( gSerialAssign.getIsCustSnTextRevised() == null ) {
            gSerialAssign.setIsCustSnTextRevised( "F" );
        }

        if ( updateRev ) {
            gSerialAssign.setRevision( getMaxRev( gSerialAssign ) );
        };

        try {
            session.saveOrUpdate( gSerialAssign );

            GSerialAssignAudit gSerialAssignAudit = new GSerialAssignAudit();
            BeanUtils.copyProperties( gSerialAssign, gSerialAssignAudit, PropertyHelper.getNullPropertyNames( gSerialAssign ) );
            session.saveOrUpdate( gSerialAssignAudit );
        } catch ( Throwable e ) {
            e.printStackTrace();
//            session.close();
            Exception exception = new Exception( e );
            throw exception;
        }
    }

    public List<String> getSnTransCurr ( String workOrder, String businessUnit ) {
        logger.info( "workOrder :" + workOrder );
        logger.info( "businessUnit :" + businessUnit );
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sq1 = new StringBuilder( 2048 );
        sq1.append( "SELECT SERIALNUM FROM SN_TRANS_CURR " );
        sq1.append( "WHERE WORK_ORDER = :WO " );
        sq1.append( "AND BUSINESS_UNIT = :BU " );
        sq1.append( "AND EXISTS (SELECT SERIALNUM FROM G_SERIAL_ASSIGN WHERE WORK_ORDER = :WO " );
        sq1.append( "AND BUSINESS_UNIT = :BU AND SERIALNUM = SN_TRANS_CURR.SERIALNUM)" );
        logger.info( "Serialnum query: " + sq1 );
        SQLQuery query = session.createSQLQuery( sq1.toString() );
        query.setParameter( "WO", workOrder );
        query.setParameter( "BU", businessUnit );
        List<Object> queryResponseList = query.list();
        List<String> response = new ArrayList();
        for ( Object queryResponse : queryResponseList ) {
            response.add( (String) queryResponse );
        }
        return response;
    }

    public SnTransHist getSnTransHistWithoutFailChain ( long snsn, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( SnTransHist.class );
        cr.add( Restrictions.eq( "snsn", snsn ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Restrictions.or( Restrictions.isNull( "failureParent" ), Restrictions.eq( "failureParent", 0L ) ) );
        cr.add( Restrictions.eq( "RStatus", "A" ) );
        SnTransHist hist = (SnTransHist) cr.uniqueResult();
        return hist;
    }

    public long getNextFailureSn ( String businessUnit ) {
        ZNextId zNextId = getNext( "SN_TRANS_HIST", businessUnit, "FAILURE_SN" );
        return zNextId.getNextId();
    }

    /**
     * This method retrieves the part revision from G_WORK_ORDERS table for the
     * given Serial number, part number and Business unit. The query looks into
     * G_SERIAL_ASSIGN table for the given SN, PN and BU to look get the
     * WORK_ORDER value to match in G_WORK_ORDERS table.
     *
     * @param partNumber
     * @param serialNumber
     * @param businessUnit
     * @return Part Revision String.
     */
    public String getPartRevFromGWorkOrder ( String partNumber, String serialNumber, String businessUnit ) {
        StringBuilder sql = new StringBuilder( 300 );

        sql.append( " select PART_REVISION " );
        sql.append( " from G_WORK_ORDERS " );
        sql.append( " where BUSINESS_UNIT = :BUSINESS_UNIT " );
        sql.append( " and WORK_ORDER IN (select WORK_ORDER " );
        sql.append( " from G_SERIAL_ASSIGN " );
        sql.append( " where SERIALNUM = :SERIAL_NUMBER " );
        sql.append( " and PART_NUMBER = :PART_NUMBER " );
        sql.append( " and BUSINESS_UNIT = :BUSINESS_UNIT) " );

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery( sql.toString() );

        query.setParameter( "BUSINESS_UNIT", businessUnit );
        query.setParameter( "SERIAL_NUMBER", serialNumber );
        query.setParameter( "PART_NUMBER", partNumber );

        return (String) query.uniqueResult();
    }

    /**
     * This method fetches the list of Heat Code Operations.
     *
     * @param partNumber
     * @param serialNumber
     * @param businessUnit
     * @return
     */
    public SnTransCurr getSnTranCurrRecord ( String partNumber, String serialNumber, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        return getSnTranCurrRecord( partNumber, serialNumber, businessUnit, session);
    }
    
    public SnTransCurr getSnTranCurrRecord ( String partNumber, String serialNumber, String businessUnit, Session session ) {
        
        Criteria cr = session.createCriteria( SnTransCurr.class );
        cr.add( Restrictions.eq( "partNumber", partNumber ) );
        cr.add( Restrictions.eq( "serialnum", serialNumber ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );

        SnTransCurr snTransCurr = (SnTransCurr) cr.uniqueResult();
        return snTransCurr;
    }

    public SnTransHist getSnTransHist ( String partNumber, String serialNumber, String businessUnit, String wokrOrder, Long stepOrder, Long stepOrderSub ) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria( SnTransHist.class );
        cr.add( Restrictions.eq( "partNumber", partNumber ) );
        cr.add( Restrictions.eq( "serialnum", serialNumber ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Restrictions.eq( "wokrOrder", wokrOrder ) );
        cr.add( Restrictions.eq( "stepOrder", stepOrder ) );
        cr.add( Restrictions.eq( "stepOrderSub", stepOrderSub ) );
        cr.add( Restrictions.eq( "accepted", "T" ) );

        SnTransHist snTranHist = (SnTransHist) cr.uniqueResult();
        return snTranHist;
    }
    
    public List<SnTransHist> getSnTransHistForWoStep ( String workOrder, String businessUnit, String operation, Long stepOrder, Long subStepOrder, String controlMfg ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( SnTransHist.class );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Restrictions.eq( "workOrder", workOrder ) );
        cr.add( Restrictions.eq( "stepOrder", stepOrder ) );
        cr.add( Restrictions.eq( "stepOrderSub", subStepOrder ) );
        cr.add( Restrictions.eq( "opControlManufacturing", controlMfg ) );
        List<SnTransHist> snTranHist = cr.list();
        return snTranHist;
    }

    public void changeAcceptanceInSnTransHist ( SnTransHist snTransHist ) {
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        snTransHist.setRevision( snTransHist.getRevision() + 1 );
        SnTransHistAudit snTransHistAudit = new SnTransHistAudit();
        PropertyHelper.copyProperties( snTransHist, snTransHistAudit );
        try {

            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.update( snTransHist );
            session.save( snTransHistAudit );
            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public GOperation getOperation ( String operationCode, List<String> businessUnits ) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria( GOperation.class );
        cr.add( Restrictions.in( "businessUnit", businessUnits ) );
        cr.add( Restrictions.eq( "operationCode", operationCode ) );
        cr.add( Restrictions.eq( "RStatus", "A" ) );

        return (GOperation) cr.uniqueResult();
    }

    private GSerialAssign getGSerialAssignFromDTO ( GSerialAssignDTO serialAssignDTO ) {
        GSerialAssign gSerialAssign = new GSerialAssign();
        // handle NotNull fields
        BeanUtils.copyProperties( serialAssignDTO, gSerialAssign, PropertyHelper.getNullPropertyNames( serialAssignDTO ) );
        gSerialAssign.setRevision( (serialAssignDTO != null && serialAssignDTO.getRevision() != null ) ? serialAssignDTO.getRevision() : 1L );
        gSerialAssign.setLabelPrinted( isNull( serialAssignDTO.getLabelPrinted() ) ? "F" : serialAssignDTO.getLabelPrinted() );
        gSerialAssign.setCustSnMtsn( isNull( serialAssignDTO.getCustSnMtsn() ) ? 0 : serialAssignDTO.getCustSnMtsn() );
        gSerialAssign.setIsCustSnTextRevised( isNull( serialAssignDTO.getIsCustSnTextRevised() ) ? "F" : serialAssignDTO.getIsCustSnTextRevised() );
        gSerialAssign.setCustSnAttachmentGrp( isNull( serialAssignDTO.getCustSnAttachmentGrp() ) ? 0 : serialAssignDTO.getCustSnAttachmentGrp() );
        gSerialAssign.setIsCustSnAttachmentRevised( isNull( serialAssignDTO.getIsCustSnAttachmentRevised() ) ? "F" : serialAssignDTO.getIsCustSnAttachmentRevised() );
        gSerialAssign.setAssetNumber( isNull( serialAssignDTO.getAssetNumber() ) ? 0 : serialAssignDTO.getAssetNumber() );
        return gSerialAssign;
    }

    public BaseDTO validateSerialNumbersForWO(SnSetupDTO snSetup, List<GSerialAssignDTO> request) throws Exception {
        BaseDTO response = new BaseDTO();
        response.setMessageType( EnumTypes.MESSAGE_TYPE.INFO );

        if ( "O".equals( snSetup.getCustSnValidate() ) ) {
            return response;
        }

        for ( GSerialAssignDTO serialAssignment : request ) {
            if ( "N".equals( snSetup.getCustSnValidate() ) && isNullorEmpty( serialAssignment.getCustSerialNumber() ) ) {
                continue;
            }

            if (!isNullorEmpty(serialAssignment.getCustSerialNumber()) && custSerialExists( serialAssignment.getCustSerialNumber(), serialAssignment.getPartNumber(), serialAssignment.getBusinessUnit(), snSetup.getCsnUniqOrSnPn() ) ) {
                response.setMessageType( EnumTypes.MESSAGE_TYPE.WARNING );
                response.setMessage( serialAssignment.getCustSerialNumber() );
                break;
            }
        }

        return response;
    }

    private boolean custSerialExists ( String custSerialNumber, String partNumber, String businessUnit, String snUniqueOrSnPn ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( GSerialAssign.class );
        cr.add( Restrictions.in( "businessUnit", businessUnit ) );
        cr.add( Restrictions.eq( "custSerialNumber", custSerialNumber ) );
        if ( "P".equals( snUniqueOrSnPn ) ) {
            cr.add( Restrictions.eq( "partNumber", partNumber ) );
        }

        List<String> results = cr.list();
        return ( !results.isEmpty() );
    }

    public boolean assignSerialNumbersToWO ( List<String> buList, String businessUnit, List<GSerialAssignDTO> request ) throws Exception {
        boolean result = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            SnSetup snSetup = getSnSetup( businessUnit );
            GOperation gOperation = getOperation( snSetup.getDfltLabelOpCode(), buList );
            String opCode = "NOOP FOUND";
            long opRev = 1L;
            String opCtrlIns = "F";
            String opCtrlMfg = "F";
            String opCtrlOsp = "F";

            if ( !isNull( gOperation ) ) {
                opCode = gOperation.getOperationCode();
                opRev = gOperation.getRevision();
                opCtrlIns = gOperation.getOpControlInspection();
                opCtrlMfg = gOperation.getOpControlManufacturing();
                opCtrlOsp = gOperation.getOpControlOsp();
            }

            SnTransCurr snTransCurrRecord;
            SnProcRequestDTO snProcRequest = new SnProcRequestDTO();
            snProcRequest.setBusinessUnit( businessUnit );

            for ( GSerialAssignDTO serialAssignment : request ) {
                GSerialAssign gSerialAssign = getGSerialAssignFromDTO( serialAssignment );
                // DTO handles it as serialNum, but table is serialnum (SERIALNUM).  It was done this way
                // for other places like RI & IP transact where the field is serialNum (SERIAL_NUM).
                gSerialAssign.setSerialnum( serialAssignment.getSerialNum() );
                gSerialAssign.setLastOperation( opCode );
                saveGSerialAssign( gSerialAssign, true );

                snProcRequest.setPartNumber( serialAssignment.getPartNumber() );
                long revision = 0;

                snTransCurrRecord = getSnTransCurr( snProcRequest, "", serialAssignment.getSerialNum() );
                if ( isNull( snTransCurrRecord ) ) {
                    snTransCurrRecord = new SnTransCurr();
                } else {
                    revision = snTransCurrRecord.getRevision();
                }
                BeanUtils.copyProperties( gSerialAssign, snTransCurrRecord, PropertyHelper.getNullPropertyNames( gSerialAssign ) );
                snTransCurrRecord.setRevision( revision ); // we do not want the gSerialAssign revision, they're different
                snTransCurrRecord.setPartRevision( serialAssignment.getPartRevision() );
                snTransCurrRecord.setOpControlInspection( opCtrlIns );
                snTransCurrRecord.setOpControlManufacturing( opCtrlMfg );
                snTransCurrRecord.setOpControlOsp( opCtrlOsp );
                snTransCurrRecord.setDateCodeQuantity( 1L );
                snTransCurrRecord.setPassFail( "P" );
                snTransCurrRecord.setLineQty( 0L );
                snTransCurrRecord.setOpcodeRevision( opRev );
                snTransCurrRecord.setAccepted( "F" );
                snTransCurrRecord.setStepOrder( 0L );
                snTransCurrRecord.setStepOrderSub( 0L );
                snTransCurrRecord.setNextOperation( "" );
                snTransCurrRecord.setNextOperationStepOrder( 0L );
                snTransCurrRecord.setNextOperationStepOrderSub( 0L );
                saveSnTransCurr( snTransCurrRecord, null );
            }

            tx.commit();
            session.close();
            result = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return result;
    }

    public boolean reassignSerialNumbersToWO ( List<String> buList, String businessUnit, List<GSerialAssign> request, String partNumber, String partRevision, String workOrder, GOperation gOperation ) throws Exception {
        boolean result = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        GWorkOrders wo = workOrderDAO.getGWorkOrder(workOrder, buList);
        List<GWorkOrderOperationSteps> stepList = null;
        if(wo != null) {
            stepList = workOrderDAO.getGWorkOrderOperationSteps(wo.getWorkOrder(), wo.getBusinessUnit(), wo.getRouteRev());
        }
        GWorkOrderOperationSteps nextStep = null;
        if(stepList != null && !stepList.isEmpty()) {
            for(GWorkOrderOperationSteps step : stepList) {
                nextStep = step;
                break;//NOPMD
            }
        }
        //String opCode = "NOOP FOUND";
        long opRev = 1L;
        String opCtrlIns = "F";
        String opCtrlMfg = "F";
        String opCtrlOsp = "F";
        //Next operation details
        String nextOp = "";
        long nextStepOrder = 0L;
        long nextStepOrderSub = 0L;

        if ( !isNull( gOperation ) ) {
            //opCode = gOperation.getOperationCode();
            opRev = gOperation.getRevision();
            opCtrlIns = gOperation.getOpControlInspection();
            opCtrlMfg = gOperation.getOpControlManufacturing();
            opCtrlOsp = gOperation.getOpControlOsp();
        }
        
        if ( nextStep != null ) {
            nextOp = nextStep.getOperationCode();
            nextStepOrder = nextStep.getStepOrder();
            nextStepOrderSub = nextStep.getStepOrderSub();
        }

        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            SnTransCurr snTransCurrRecord;
            SnProcRequestDTO snProcRequest = new SnProcRequestDTO();
            snProcRequest.setBusinessUnit( businessUnit );
            // Passed in partNumber may not be the same as serialAssign part number
            //  When updating gSerialAssign, we want to get the old record & updateRelation it with new part number
            //  For snTransCurr, we want to find using the new part number. If record exists then updateRelation, else write a new one
            snProcRequest.setPartNumber( partNumber );

            for ( GSerialAssign gSerialAssign : request ) {
                if ( !isNull( gSerialAssign ) ) {

                    saveGSerialAssign( gSerialAssign, false );

                    snTransCurrRecord = getSnTransCurr( snProcRequest, "", gSerialAssign.getSerialnum() );
                    long revision = 0;
                    if ( isNull( snTransCurrRecord ) ) {
                        snTransCurrRecord = new SnTransCurr();
                    } else {
                        revision = snTransCurrRecord.getRevision();
                    }
                    BeanUtils.copyProperties( gSerialAssign, snTransCurrRecord, PropertyHelper.getNullPropertyNames( gSerialAssign ) );
                    snTransCurrRecord.setRevision( revision ); // we do not want the gSerialAssign revision, they're different
                    snTransCurrRecord.setPartRevision( partRevision );
                    snTransCurrRecord.setOpControlInspection( opCtrlIns );
                    snTransCurrRecord.setOpControlManufacturing( opCtrlMfg );
                    snTransCurrRecord.setOpControlOsp( opCtrlOsp );
                    snTransCurrRecord.setDateCodeQuantity( 1L );
                    snTransCurrRecord.setPassFail( "P" );
                    snTransCurrRecord.setLineQty( 0L );
                    snTransCurrRecord.setOpcodeRevision( opRev );
                    snTransCurrRecord.setAccepted( "F" );
                    snTransCurrRecord.setStepOrder( 0L );
                    snTransCurrRecord.setStepOrderSub( 0L );
                    snTransCurrRecord.setNextOperation( nextOp );
                    snTransCurrRecord.setNextOperationStepOrder( nextStepOrder );
                    snTransCurrRecord.setNextOperationStepOrderSub( nextStepOrderSub );
                    saveSnTransCurr( snTransCurrRecord, null );

                    //get SN_UPPER_LEVEL TRANSACTION
                    SnUpperLevel originalSnUpper = itemDAO.getPnBySnUpperLevel( businessUnit, gSerialAssign.getSerialnum() );
                    SnUpperLevel newSnUpperLevel = new SnUpperLevel();
                    if ( originalSnUpper != null ) {
                        BeanUtils.copyProperties( originalSnUpper, newSnUpperLevel );
                        if ( !originalSnUpper.getUlPartNumber().equals( partNumber ) ) {
                            originalSnUpper.setRStatus( "I" );

                            newSnUpperLevel.setUlPartNumber( partNumber );
                            newSnUpperLevel.setSnUpperLevelPk( 0 );
                            newSnUpperLevel.setWorkOrder( workOrder );
                            BigDecimal newRev = new BigDecimal( ( newSnUpperLevel.getUlRev().intValue() ) ).add( new BigDecimal( "1.001" ) );
                            newSnUpperLevel.setUlRev( newRev );
                            newSnUpperLevel.setDeviceApproved( "F" );
                            newSnUpperLevel.setIsConfigComplete( "F" );

                            snUpperLevelDAO.saveOrUpdateSnUpperLevel( originalSnUpper );
                            snUpperLevelDAO.saveOrUpdateSnUpperLevel( newSnUpperLevel );
                        }
                    }
                }
            }
            tx.commit();
            session.close();
            result = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return result;
    }

    public BaseDTO unassignSerialNumbersFromWO ( String businessUnit, String workOrder, String partNumber, List<GSerialAssignDTO> request ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        SnSetup snSetup = getSnSetup( businessUnit );
        BaseDTO result = new BaseDTO();

        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            result = transactionsExistForWo(businessUnit, workOrder, partNumber, request );
            if ( result.getMessageType() == EnumTypes.MESSAGE_TYPE.ERROR ) {
                return result;
            }

            SnProcRequestDTO snProcRequest = new SnProcRequestDTO();
            snProcRequest.setBusinessUnit( businessUnit );
            snProcRequest.setPartNumber( partNumber );
            for ( GSerialAssignDTO serialAssignment : request ) {
                GSerialAssign gSerialAssign = getGSerialAssignRecord( serialAssignment.getSerialNum(), partNumber, businessUnit );
                if ( !isNull( gSerialAssign ) ) {
                    session.delete( gSerialAssign );
                    SnTransCurr snTransCurr = getSnTransCurr( snProcRequest, "", serialAssignment.getSerialNum() );
                    snTransCurr.setLastOperation( snSetup.getDfltUnAsgnOpcde() );
                    snTransCurr.setNextOperation( "NOOP FOUND" );
                    snTransCurr.setNextOperationStepOrder( 0L );
                    snTransCurr.setNextOperationStepOrderSub( 0L );
                    saveSnTransCurr( snTransCurr , null );
                }
            }
            tx.commit();
            session.close();
//            result = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return result;
    }

    private boolean checkTableForTrans ( String sql, String businessUnit, String workOrder, String partNumber ) {
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery( sql );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "partNumber", partNumber );
        query.setParameter( "workOrder", workOrder );

        List<String> ipResults = query.list();
        return ( ipResults.isEmpty() );
    }

    private BaseDTO transactionsExistForWo (String businessUnit, String workOrder, String partNumber, List<GSerialAssignDTO> request ) throws Exception {
        BaseDTO response = new BaseDTO();
        response.setMessageType( EnumTypes.MESSAGE_TYPE.INFO );

        boolean result;
        // Trying to do these checks with the least overhead possible.
        List<String> serialList = new ArrayList();
        for ( GSerialAssignDTO serialDTO : request ) {
            serialList.add( serialDTO.getSerialNum() );
        }
        String serialStr = "'" + StringUtils.join( serialList, "','" ) + "'";

        StringBuilder sql = new StringBuilder( 300 );
        sql.append( "SELECT SERIAL_NUM FROM IP_TRANSACT " );
        sql.append( " WHERE (SERIAL_NUM in (" ).append( serialStr ).append( "))" );
        sql.append( " and (BUSINESS_UNIT = :businessUnit) and (R_STATUS = 'A')" );
        sql.append( " and IPSN in (select IPSN from IP_RECORD" );
        sql.append( "   where ((PART_NUMBER = :partNumber) or (WORK_ORDER = :workOrder))" );
        sql.append( "   and (BUSINESS_UNIT = :businessUnit))" );

        result = checkTableForTrans( sql.toString(), businessUnit, workOrder, partNumber );

        if ( result ) {
            sql.setLength( 0 );
            sql.append( "SELECT SN FROM NC_SERIAL_MASTER " );
            sql.append( " WHERE (SN in (" ).append( serialStr ).append( "))" );
            sql.append( " and (BUSINESS_UNIT = :businessUnit)" );
            sql.append( " and NCSN in (Select NCSN from NONCONFORM" );
            sql.append( "   where ((NC_PN = :partNumber) or (WORK_ORDER = :workOrder))" );
            sql.append( "   and (BUSINESS_UNIT = :businessUnit))" );
            result = checkTableForTrans( sql.toString(), businessUnit, workOrder, partNumber );
        }

        if ( result ) {
            sql.setLength( 0 );
            sql.append( "SELECT UL_SERIAL_NUMBER FROM SN_UPPER_LEVEL " );
            sql.append( " WHERE (UL_SERIAL_NUMBER in (" ).append( serialStr ).append( "))" );
            sql.append( " and (BUSINESS_UNIT = :businessUnit) and (R_STATUS = 'A')" );
            sql.append( " and (UL_PART_NUMBER = :partNumber) and (WORK_ORDER = :workOrder)" );
            result = checkTableForTrans( sql.toString(), businessUnit, workOrder, partNumber );
        }

        if ( result ) {
            sql.setLength( 0 );
            sql.append( "SELECT LL_SERIAL_NUMBER FROM SN_LOWER_LEVEL " );
            sql.append( " WHERE (LL_SERIAL_NUMBER in (" ).append( serialStr ).append( "))" );
            sql.append( " and (BUSINESS_UNIT = :businessUnit)" );
            sql.append( " and (LL_PART_NUMBER = :partNumber) and (WORK_ORDER = :workOrder)" );
            sql.append( " and LL_ULSN in (Select ULSN from SN_UPPER_LEVEL" );
            sql.append( "   where (SN_LOWER_LEVEL.UL_REV = SN_UPPER_LEVEL.UL_REV)" );
            sql.append( "   and (R_STATUS = 'A') and (BUSINESS_UNIT = :businessUnit))" );
            result = checkTableForTrans( sql.toString(), businessUnit, workOrder, partNumber );
        }

//        DDD 4/16/2019: Commented following code as per MK we should not be checking into SN_TRANS_HIST. Also this was reported as failure
//        if ( result ) {
//            sql.setLength( 0 );
//
//            sql.append( "SELECT SERIALNUM FROM SN_TRANS_HIST " );
//            sql.append( " WHERE (SERIALNUM in (" ).append( serialStr ).append( "))" );
//            sql.append( " and (BUSINESS_UNIT = :businessUnit) and (R_STATUS = 'A')" );
//            sql.append( " and (PART_NUMBER = :partNumber) and (WORK_ORDER = :workOrder)" );
//            sql.append( " and (operation not in ('" ).append( snSetup.getDfltLabelOpCode() ).append( "','" ).append( snSetup.getDfltReAsgnOpcde() ).append( "','" ).append( snSetup.getDfltUnAsgnOpcde() ).append( "'))" );
//            result = checkTableForTrans( sql.toString(), businessUnit, workOrder, partNumber );
//        }

        if ( !result ) {
            response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            response.setMessage( "SERIAL_UNASSIGN_OPEN_TRANS" );
        }

        return response;
    }
    
    
    
    public TraceElementStatusQueryResponseDTO getTraceElementStatusQueryResult (String serialnum, String heatCode, String dateCode, String lotCode, String traceCode, String partNumber, String partRevision, String workOrder, String lastOp, Long stepOrder, Long stepOrderSub, 
                                                                           String opControlInsp, String opControlManuf, String opControlOsp, Long nextOpStepOrder, Long nextOpStepOrderSub, String passFail, String nextOp, String factoryCode, String locationCode, String operator,
                                                                           String workCenter, Date dateOfOperationFrom, Date dateofOperationTo, String itemTypeE, String itemTypeM, String itemTypeP, String priority, String woStatus, String project, String routeTempUsed, Long routeTempRev,
                                                                           String planner, Date dateReleasedFrom, Date dateReleasedTo, Date schedCompDatefrom, Date schedCompDateTo, String businessUnit, List<String> businessUnitList, String checkProjectAccess, String loginId) throws Exception {
        Session session = sessionFactory.getCurrentSession();
//        List<String> itemTypeList = new ArrayList<>();
//        if(!isNullorEmpty(itemTypeE) && "T".equals(itemTypeE)){
//            itemTypeList.add("E");
//        }
//        if(!isNullorEmpty(itemTypeM) && "T".equals(itemTypeM)){
//            itemTypeList.add("M");
//        }
//        if(!isNullorEmpty(itemTypeP) && "T".equals(itemTypeP)){
//            itemTypeList.add("P");
//        }
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "SELECT SN_TRANS_CURR.*,\n" +
                    "       G_ITEM_MASTER.ITEM_TYPE,\n" +
                    "       G_WORK_ORDERS.PROJECT,\n" +
                    "       G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED,\n" +
                    "       G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED,\n" +
                    "       G_WORK_ORDERS.PLANNER,\n" +
                    "       G_WORK_ORDERS.JOBDATE,\n" +
                    "       G_WORK_ORDERS.SCH_COMPLETE_DATE,\n" +
                    "       G_WORK_ORDERS.WORK_ORDER_STATUS,\n" +
                    "       SFE_PRIORITY.PRIORITY\n" +
                    "  FROM SN_TRANS_CURR  SN_TRANS_CURR\n" +
                    "       LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n" +
                    "           ON     (SN_TRANS_CURR.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n" +
                    "              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList))\n" +
                    "       LEFT JOIN G_WORK_ORDERS G_WORK_ORDERS\n" +
                    "           ON     (SN_TRANS_CURR.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER)\n" +
                    "              AND (G_WORK_ORDERS.BUSINESS_UNIT IN (:buList))\n" +
                    "       LEFT JOIN SFE_PRIORITY SFE_PRIORITY\n" +
                    "           ON     (G_WORK_ORDERS.WORK_ORDER = SFE_PRIORITY.WORK_ORDER)\n" +
                    "              AND (SFE_PRIORITY.BUSINESS_UNIT IN (:buList)) \n" );
        
        sql.append(" WHERE  1 = 1 \n");
        if(!isNullorEmpty(serialnum)){
            if(serialnum.contains("%") || serialnum.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.SERIALNUM like :serialnum) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.SERIALNUM = :serialnum) \n");
            }
        }
        if(!isNullorEmpty(heatCode)){
            if(heatCode.contains("%") || heatCode.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.HEAT_CODE like :heatCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.HEAT_CODE = :heatCode) \n");
            }
        }
        if(!isNullorEmpty(dateCode)){
            if(dateCode.contains("%") || dateCode.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.DATE_CODE like :dateCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.DATE_CODE = :dateCode) \n");
            }
        }
        if(!isNullorEmpty(lotCode)){
            if(lotCode.contains("%") || lotCode.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.LOT_CODE like :lotCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.LOT_CODE = :lotCode) \n");
            }
        }
        if(!isNullorEmpty(traceCode)){
            if(traceCode.contains("%") || traceCode.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.TRACE_CODE like :traceCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.TRACE_CODE = :traceCode) \n");
            }
        }
        if(!isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.PART_NUMBER like :partNumber) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.PART_NUMBER = :partNumber) \n");
            }
        }
        if(!isNullorEmpty(partRevision)){
            if(partRevision.contains("%") || partRevision.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.PART_REVISION like :partRevision) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.PART_REVISION = :partRevision) \n");
            }
        }
        if(!isNullorEmpty(workOrder)){
            if(workOrder.contains("%") || workOrder.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.WORK_ORDER like :workOrder) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.WORK_ORDER = :workOrder) \n");
            }
        }
        if(!isNullorEmpty(lastOp)){
            if(lastOp.contains("%") || lastOp.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.LAST_OPERATION like :lastOp) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.LAST_OPERATION = :lastOp) \n");
            }
        }   
        if(stepOrder != null && stepOrder > 0){
            sql.append(" AND (SN_TRANS_CURR.STEP_ORDER = :stepOrder) \n");
        }
        if(stepOrderSub != null && stepOrderSub > 0){
            sql.append(" AND (SN_TRANS_CURR.STEP_ORDER_SUB = :stepOrderSub) \n");
        }
        if(!isNullorEmpty(opControlInsp)){
            sql.append(" AND (SN_TRANS_CURR.OP_CONTROL_INSPECTION = :opControlInsp) \n");
        }
        if(!isNullorEmpty(opControlManuf)){
            sql.append(" AND (SN_TRANS_CURR.OP_CONTROL_MANUFACTURING = :opControlManuf) \n");
        }
        if(!isNullorEmpty(opControlOsp)){
            sql.append(" AND (SN_TRANS_CURR.OP_CONTROL_OSP = :opControlOsp) \n");
        }
        if(nextOpStepOrder != null && nextOpStepOrder > 0){
            sql.append(" AND (SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER = :nextOpStepOrder) \n");
        }
        if(nextOpStepOrderSub != null && nextOpStepOrderSub > 0){
            sql.append(" AND (SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB = :nextOpStepOrderSub) \n");
        }
        if(!isNullorEmpty(passFail)){
            if(passFail.contains("%") || passFail.contains("_")){
                 sql.append(" AND (SN_TRANS_CURR.PASS_FAIL like :passFail) \n");
            }
            else{
                 sql.append(" AND (SN_TRANS_CURR.PASS_FAIL = :passFail) \n");
            }
        }
        if(!isNullorEmpty(nextOp)){
            if(nextOp.contains("%") || nextOp.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.NEXT_OPERATION like :nextOp) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.NEXT_OPERATION = :nextOp) \n");
            }
        }
        if(!isNullorEmpty(factoryCode)){
            if(nextOp.contains("%") || nextOp.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.FACTORY_CODE like :factoryCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.FACTORY_CODE = :factoryCode) \n");
            }
        }
        if(!isNullorEmpty(locationCode)){
            if(nextOp.contains("%") || nextOp.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.LOCATE_CODE like :locationCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.LOCATE_CODE = :locationCode) \n");
            }
        }
        if(!isNullorEmpty(operator)){
            if(operator.contains("%") || operator.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.OPERATOR like :operator) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.OPERATOR = :operator) \n");
            }
        }
        if(!isNullorEmpty(workCenter)){
            if(workCenter.contains("%") || workCenter.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.WORK_CENTER like :workCenter) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.WORK_CENTER = :workCenter) \n");
            }
        }
        if(!isNullorEmpty(priority)){
            sql.append(" AND (SFE_PRIORITY.PRIORITY = :priority) \n");
        }
        if(!isNullorEmpty(woStatus)){
            sql.append(" AND (G_WORK_ORDERS.WORK_ORDER_STATUS = :woStatus) \n");
        }
        if(!isNullorEmpty(project)){
            if(project.contains("%") || project.contains("_")){
                sql.append(" AND (G_WORK_ORDERS.PROJECT like :project) \n");
            }
            else{
                sql.append(" AND (G_WORK_ORDERS.PROJECT = :project) \n");
            }
        }
        if(!isNullorEmpty(routeTempUsed)){
            if(routeTempUsed.contains("%") || routeTempUsed.contains("_")){
                sql.append(" AND (G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED like :routeTempUsed) \n");
            }
            else{
                sql.append(" AND (G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED = :routeTempUsed) \n");
            }
        }
        if(!isNull(routeTempRev) && routeTempRev > 0){
           sql.append(" AND (G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED = :routeTempRev) \n");
        }
        if(!isNullorEmpty(planner)){
            if(planner.contains("%") || planner.contains("_")){
                sql.append(" AND (G_WORK_ORDERS.PLANNER like :planner) \n");
            }
            else{
                sql.append(" AND (G_WORK_ORDERS.PLANNER = :planner) \n");
            }
        }
        if(!isNull(dateOfOperationFrom)){
            sql.append(" AND (SN_TRANS_CURR.OPDATETIME >= :dateOfOperationFrom) \n");
        }
        if(!isNull(dateofOperationTo)){
            sql.append(" AND (SN_TRANS_CURR.OPDATETIME <= :dateofOperationTo) \n");
        }
        if(!isNull(dateReleasedFrom)){
            sql.append(" AND (G_WORK_ORDERS.JOBDATE >= :dateReleasedFrom) \n");
        }
        if(!isNull(dateReleasedTo)){
            sql.append(" AND (G_WORK_ORDERS.JOBDATE <= :dateReleasedTo) \n");
        }
        if(!isNull(schedCompDatefrom)){
            sql.append(" AND (G_WORK_ORDERS.SCH_COMPLETE_DATE >= :schedCompDatefrom) \n");
        }
        if(!isNull(schedCompDateTo)){
            sql.append(" AND (G_WORK_ORDERS.SCH_COMPLETE_DATE <= :schedCompDateTo) \n");
        }
//        if(!isNull(itemTypeList) && !itemTypeList.isEmpty()){
//            sql.append(" AND (G_ITEM_MASTER.ITEM_TYPE IN (:itemTypeList)) \n");
//        }
        
        if("T".equals(checkProjectAccess)){
            sql.append(projectAccess.createProjectSQL("G_WORK_ORDERS.PROJECT", loginId, businessUnit, true));
        } 
        
        sql.append(" AND (SN_TRANS_CURR.BUSINESS_UNIT = :businessUnit) \n");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("buList", businessUnitList);
        if(!isNullorEmpty(serialnum)){
            query.setParameter("serialnum", serialnum);
        }
        if(!isNullorEmpty(heatCode)){
            query.setParameter("heatCode", heatCode);
        }
        if(!isNullorEmpty(dateCode)){
            query.setParameter("dateCode", dateCode);
        }
        if(!isNullorEmpty(lotCode)){
            query.setParameter("lotCode", lotCode);
        }
        if(!isNullorEmpty(traceCode)){
            query.setParameter("traceCode", traceCode);
        }
        if(!isNullorEmpty(partNumber)){
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullorEmpty(partRevision)){
            query.setParameter("partRevision", partRevision);
        }
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(lastOp)){
            query.setParameter("lastOp", lastOp);
        }
        if(!isNull(stepOrder) && stepOrder >0){
            query.setParameter("stepOrder", stepOrder);
        }
        if(!isNull(stepOrderSub) && stepOrderSub>0){
            query.setParameter("stepOrderSub", stepOrderSub);
        }
        if(!isNullorEmpty(opControlInsp)){
            query.setParameter("opControlInsp", opControlInsp);
        }
        if(!isNullorEmpty(opControlManuf)){
            query.setParameter("opControlManuf", opControlManuf);
        }
        if(!isNullorEmpty(opControlOsp)){
            query.setParameter("opControlOsp", opControlOsp);
        }     
        if(!isNull(nextOpStepOrder) && nextOpStepOrder > 0){
            query.setParameter("nextOpStepOrder", nextOpStepOrder);
        } 
        if(!isNull(nextOpStepOrderSub) && nextOpStepOrderSub > 0){
            query.setParameter("nextOpStepOrderSub", nextOpStepOrderSub);
        } 
        if(!isNullorEmpty(passFail)){
            query.setParameter("passFail", passFail);
        }
        if(!isNullorEmpty(nextOp)){
            query.setParameter("nextOp", nextOp);
        }
        if(!isNullorEmpty(factoryCode)){
            query.setParameter("factoryCode", factoryCode);
        }
        if(!isNullorEmpty(locationCode)){
            query.setParameter("locationCode", locationCode);
        }
        if(!isNullorEmpty(operator)){
            query.setParameter("operator", operator);
        }
        if(!isNullorEmpty(workCenter)){
            query.setParameter("workCenter", workCenter);
        }
        if(!isNullorEmpty(priority)){
            query.setParameter("priority", priority);
        }
        if(!isNullorEmpty(woStatus)){
            query.setParameter("woStatus", woStatus);
        }
        if(!isNullorEmpty(project)){
            query.setParameter("project", project);
        }
        if(!isNullorEmpty(routeTempUsed)){
            query.setParameter("routeTempUsed", routeTempUsed);
        }
        if(!isNull(routeTempRev) && routeTempRev > 0){
            query.setParameter("routeTempRev", routeTempRev);
        }
        if(!isNullorEmpty(planner)){
            query.setParameter("planner", planner);
        }
        if(!isNull(dateOfOperationFrom)){
            query.setParameter("dateOfOperationFrom", dateOfOperationFrom);
        }
        if(!isNull(dateofOperationTo)){
            query.setParameter("dateofOperationTo", dateofOperationTo);
        }
        if(!isNull(dateReleasedFrom)){
            query.setParameter("dateReleasedFrom", dateReleasedFrom);
        }
        if(!isNull(dateReleasedTo)){
            query.setParameter("dateReleasedTo", dateReleasedTo);
        }
        if(!isNull(schedCompDatefrom)){
            query.setParameter("schedCompDatefrom", schedCompDatefrom);
        }
        if(!isNull(schedCompDateTo)){
            query.setParameter("schedCompDateTo", schedCompDateTo);
        }
//        if(!isNull(itemTypeList) && !itemTypeList.isEmpty()){
//            query.setParameterList("itemTypeList", itemTypeList);
//        }
        
        List<Object[]> qlist = query.list();
        TraceElementStatusQueryResponseDTO response = new TraceElementStatusQueryResponseDTO();
        List<TraceElementQueryResponseObj> recordList = new ArrayList();
        for(Object[] element: qlist){
            TraceElementQueryResponseObj record =  new TraceElementQueryResponseObj(element);
            recordList.add(record);
        }
        response.setTraceElementStatusList(recordList);
        return response;
    }
    
    public SnTransCurr getSnTransCurrRec ( String businessUnit, long snsn) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria( SnTransCurr.class );
        cr.add( Restrictions.eq( "snsn", snsn ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );

        SnTransCurr snTranCurr = (SnTransCurr) cr.uniqueResult();
        return snTranCurr;
    }
    
    public void deleteSnTransCurrRecord ( SnTransCurr snTransCurr ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.delete(snTransCurr);
            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public List<SnTransCurrAudit> getSnTransCurrHistory(long snsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(SnTransCurrAudit.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("snsn", snsn));
        ca.addOrder(Order.desc("revision"));
        List<SnTransCurrAudit> records = ca.list();
        return records;
    }
    
    public SnTransHist getSnTransHistRecord(long snsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(SnTransHist.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("snsn", snsn));
        SnTransHist record = (SnTransHist) ca.uniqueResult();
        return record;
    }
    
    public void updateSnTransHistRecord ( SnTransHist snTransHist, boolean isDelete, String whoModified ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            SnTransHistAudit snTransHistAudit = new SnTransHistAudit();
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if(isDelete){
                snTransHist.setRStatus("I");
            }
            snTransHist.setWhoModified(whoModified);
            snTransHist.setRevision(snTransHist.getRevision() + 1);
            snTransHist.setDateModified(dateUtils.getCurrentDBDate());
            PropertyHelper.copyProperties( snTransHist, snTransHistAudit );
            session.update(snTransHist);
            session.save(snTransHistAudit);
            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public List<SnTransHistAudit> getSnTransHistAuditTrail(long snsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(SnTransHistAudit.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("snsn", snsn));
        ca.addOrder(Order.desc("revision"));
        List<SnTransHistAudit> records = ca.list();
        return records;
    }
    
    public List<SnTransHist> getSnTransHistList(String serialnum, String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(SnTransHist.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("serialnum", serialnum));
        ca.add(Restrictions.eq("partNumber", partNumber));
        List<SnTransHist> records = ca.list();
        return records;
    }
    
    public Long saveGHostSerialAssignment ( GHostSerialAssignments hostSerialAssign, Session session ) throws Exception {
        Long response = new Long( 0 );
        ZNextId zNextId = getNext( "G_HOST_SERIAL_ASSIGNMENTS", hostSerialAssign.getBusinessUnit(), "TRANS_ID" );
        hostSerialAssign.setTransId(zNextId.getNextId() );
        session.save( hostSerialAssign );
        response = hostSerialAssign.getTransId();
        return response;
    }

}
