// LINT_TAG D5D4AD304F02FE4AB6F4E318E35BF00AD4A39A23CEEFE24C6FB1108959704012
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GSerialAssignDTO;
import com.tiptech.tipqadatamodel.dto.OperationStepDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnProcResponseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SnTransHistParamsFromSfeDTO;
import com.tiptech.tipqadatamodel.dto.SnTransSnDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectDTO;
import com.tiptech.tipqadatamodel.dto.TraceElementQueryResponseObj;
import com.tiptech.tipqadatamodel.dto.TraceElementStatusQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;
import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.Random;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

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
    
    @Autowired
    private TestInspectListDAO testInspectListDAO;
    
    @Autowired
    SnSetupDAO snSetupDAO;
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    SerialReworkOrScrapDAO serialReworkOrScrapDAO;
    
    @Autowired
    InspectionDAO inspectionDAO;
    
    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;
    
    private SnSetupDTO snSetup;
    private boolean inspectionOperation;
    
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
//        SQLQuery query = session.createNativeQuery( sb.toString() );
//        query.addEntity( SnSetup.class );
//        query.setParameter( "BUSINESS_UNIT", businessUnit );
//        SnSetup snSetup = (SnSetup) query.uniqueResult();
//        return snSetup;

        // DDD: added hibernate query to get SN_SETUP_EXT data in the POJO class object. If this fails talk to DDD
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSetup> criteria = builder.createQuery(SnSetup.class);
        Root<SnSetup> root = criteria.from(SnSetup.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<SnSetup> subRoot = subquery.from(SnSetup.class);
        subquery.select(builder.max(subRoot.get("snsetupSn"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("snsetupSn"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SnSetup result = session.createQuery(criteria).uniqueResult();
        return result;
    }


    public SnTransCurr getSnTransCurr ( SnProcRequestDTO aRequest, String dfltReAsgnOpcde, String serialnum ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
        GroupQueryCondition groupQueryCondition = null;

        if (!isNullorEmpty(serialnum)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialnum));
            if ( Objects.equals( dfltReAsgnOpcde, aRequest.getOperationCode() ) ) {
                conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", aRequest.getComponentPart()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", aRequest.getPartNumber()));
            }
        } else {
            if ( !isNullorEmpty( aRequest.getWorkOrder() ) ) {
                conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", aRequest.getWorkOrder()));
            } else {
                groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "workOrder", null));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "workOrder", ""));
                groupQueryConditionList.add(groupQueryCondition);
                if ( !isNullorEmpty( aRequest.getHeatCode() ) ) {
                    conditions.add(new QueryCondition(ConditionType.EQ, "heatCode", aRequest.getHeatCode()));
                } else {
                    groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "heatCode", null));
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "heatCode", ""));
                    groupQueryConditionList.add(groupQueryCondition);
                }
                if ( !isNullorEmpty( aRequest.getDateCode() ) ) {
                    conditions.add(new QueryCondition(ConditionType.EQ, "dateCode", aRequest.getHeatCode()));
                } else {
                    groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "dateCode", null));
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "dateCode", ""));
                    groupQueryConditionList.add(groupQueryCondition);
                }
                if ( !isNullorEmpty( aRequest.getLotCode() ) ) {
                    conditions.add(new QueryCondition(ConditionType.EQ, "lotCode", aRequest.getLotCode()));
                } else {
                    groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "lotCode", null));
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "lotCode", ""));
                    groupQueryConditionList.add(groupQueryCondition);
                }
                if ( !isNullorEmpty( aRequest.getTraceCode() ) ) {
                    conditions.add(new QueryCondition(ConditionType.EQ, "traceCode", aRequest.getTraceCode()));
                } else {
                    groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "traceCode", null));
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "traceCode", ""));
                    groupQueryConditionList.add(groupQueryCondition);
                }
            }
            groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "serialnum", null));
            groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "serialnum", ""));
            groupQueryConditionList.add(groupQueryCondition);
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", aRequest.getPartNumber()));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aRequest.getBusinessUnit()));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "snsn"));

        List<SnTransCurr> snTransCurrList = queryList(SnTransCurr.class, conditions, session, orders, groupQueryConditionList);

        if (!snTransCurrList.isEmpty()) {
            return snTransCurrList.get(0);
        } else {
            return null;
        }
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
        snTransCurr.setDateModified( dateUtils.getCurrentUTCDate() );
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

        SnTransCurr savedCurr = getSnTransCurrRec(snTransCurr.getBusinessUnit(), snTransCurr.getSnsn(), session);
        
        SnTransCurrAudit snTransCurrAudit = new SnTransCurrAudit();
        PropertyHelper.copyProperties( savedCurr, snTransCurrAudit );
        snTransCurrAudit.setSnTransCurrPk( savedCurr.getSnTransCurrPk() );
        session.save( snTransCurrAudit );
        session.flush();
        return savedCurr;
    }

    public SnTransSnDTO saveSnTransCurrWithBatch ( SnTransCurr snTransCurr, SnProcRequestDTO aRequest, SnTransHistParamsFromSfeDTO sfeParams) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return saveSnTransCurrWithBatch(session, snTransCurr, aRequest, sfeParams);
    }
    

    public SnTransSnDTO saveSnTransCurrWithBatch (Session session, SnTransCurr snTransCurr, SnProcRequestDTO aRequest, SnTransHistParamsFromSfeDTO sfeParams) throws Exception {
        SnTransSnDTO response = new SnTransSnDTO();
        ZNextId zNextId = null;
        snTransCurr.setRevision( snTransCurr.getRevision() + 1L );
        if(snTransCurr.getWhoModified() == null) {
            snTransCurr.setWhoModified( "system" );
        }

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
            if (!isNull(sfeParams)) {
                snTransHist.setBatchNumber(sfeParams.getBatchNumber());
                snTransHist.setTransHistMtsn(sfeParams.getGroupNoteMtsn());
                snTransHist.setAttachmentGrp(sfeParams.getGroupNoteAttachGrp());
                snTransHist.setMfgPercentageCmplt(sfeParams.getMfgPercentageCmplt());
            } else {
                snTransHist.setMfgPercentageCmplt(0L);
            }
            
            if(aRequest != null){
                snTransHist.setOperation(aRequest.getOperationCode());
                snTransHist.setOpcodeRevision(aRequest.getOpcodeRevision());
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
                snTransHist.setWorkCenter(aRequest.getWorkCenter());
                
               // snTransHist.setLineQty(0L); //TODO : Buy off Quantity NC was not developed for GE. Hence defaulting it to Zero.
                if (aRequest.getOpControlInspection() != null && !"".equals(aRequest.getOpControlInspection())) {
                    snTransHist.setOpControlInspection(aRequest.getOpControlInspection());
                }
                snTransHist.setTransHistMtsn(aRequest.getTransHistMtsn());
            }
            response.setSnTransHistSn(saveSnTransHist(snTransHist, session));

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
        Long response = Long.valueOf( 0 );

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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "operation", operation));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));

        List<SnTransHist> snTransHist = queryList(SnTransHist.class, conditions, orders, session);
        if ( !snTransHist.isEmpty() ) {
            return snTransHist.get( 0 );
        } else {
            return null;
        }
    }

    public SnTransHist getRecentSNTransactionFromHistNonSerialized ( String workOrder, String operation, Long stepOrder, Long stepOrderSub, String businessUnit ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "operation", operation));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));

        List<SnTransHist> snTransHist = queryList(SnTransHist.class, conditions, orders, session);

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
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "WORK_ORDER", workOrder );
        query.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
//        BigDecimal rev  = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal rev = (!isNull(result))? new BigDecimal( result.toString() ) : null;
        if ( rev != null ) {
            revision = rev.longValue();
        }

        sb.setLength( 0 );
        sb.append( "select op.STEP_SN, op.OPERATION_CODE, op.STEP_ORDER, op.STEP_ORDER_SUB, op.OPERATION_STATUS, op.WORK_CENTER " );
        sb.append( "from G_WORK_ORDER_OPERATION_STEPS op " );
        sb.append( "where STEP_SN in ( " );
        sb.append( "  select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos " );
        sb.append( "    where (WORK_ORDER = :WORK_ORDER) " );
        sb.append( "    and ((ALT_OPERATION IS NULL) or (ALT_OPERATION in ('N', ''))) " );
        sb.append( "    and (BUSINESS_UNIT = :BUSINESS_UNIT) " );
        sb.append( "    and (ROUTE_REV <= " ).append( revision ).append( ") " );  // couldn't get this to bind as a param... why?
        sb.append( "    group by GROUP_ID) " );
        sb.append( "and (BUSINESS_UNIT = :BUSINESS_UNIT) and (R_STATUS = 'A') " );
        sb.append( "and op.WORK_ORDER = :WORK_ORDER " );
        sb.append( "order by STEP_ORDER, STEP_ORDER_SUB " );

        NativeQuery opQuery = session.createNativeQuery( sb.toString() );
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
        return gSerialAssignExists( serialNum, partNumber, List.of(businessUnit), snSetUpSnUniqueOrSnPn);
    }

    public boolean gSerialAssignExists (
            String serialNum,
            String partNumber,
            List<String> buList,
            String snSetUpSnUniqueOrSnPn ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder( 200 );
        sql.append( " SELECT G_SERIAL_ASSIGN_PK FROM G_SERIAL_ASSIGN " );
        sql.append( " WHERE (SERIALNUM = :SERIALNUM) and BUSINESS_UNIT IN (:buList) " );
//        if ("P".equals(snSetUpSnUniqueOrSnPn)) {
        sql.append( " AND PART_NUMBER = :PART_NUMBER" );
//        }
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "SERIALNUM", serialNum );
        query.setParameter( "buList", buList );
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

        NativeQuery query = session.createNativeQuery( sql.toString() );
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
        query = session.createNativeQuery( sql.toString() );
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

        NativeQuery query = session.createNativeQuery( sql.toString() );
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
        NativeQuery query = session.createNativeQuery( sql.toString() );

        for ( int i = 0; i < 20; i++ ) {
            result = random.nextInt( upperLimit ) + lowerLimit;
            query.setParameter( "ASSET_NUMBER", i );
            query.setParameter( "BUSINESS_UNIT", aRequest.getBusinessUnit() );
            o = (Object[]) query.uniqueResult();
            if ( o == null ) {
                found = true;
                break;
            }
        }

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
        NativeQuery query = session.createNativeQuery( sql.toString() );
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
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteriaQuery = builder.createQuery(Long.class);
        Root<GSerialAssignAudit> root = criteriaQuery.from(GSerialAssignAudit.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("partNumber"), partNumber));
        predicates.add(builder.equal(root.get("serialnum"), serialNumber));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));

        criteriaQuery.select(builder.max(root.get("revision"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Long maxRev = session.createQuery(criteriaQuery).uniqueResult();

        long response = ( isNull( maxRev ) ) ? 1 : maxRev + 1;
        return response;
    }

    public GSerialAssign getGSerialAssign ( SnProcRequestDTO aRequest, String serialnum ) {
        return getGSerialAssignRecord( serialnum, aRequest.getPartNumber(), aRequest.getBusinessUnit() );
    }

    public GSerialAssign getGSerialAssignRecord ( String serialnum, String partNumber, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialnum));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));

        GSerialAssign records = querySingle(session, GSerialAssign.class, conditions);
        return records;
    }

    public List<GSerialAssignAudit> getGSerialAssignAuditList ( String serialnum, String partNumber, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialnum));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));

        List<GSerialAssignAudit> gSerialAssignAudit = queryList(GSerialAssignAudit.class, conditions, session);
        return gSerialAssignAudit;
    }

    public List<GSerialAssign> getGSerialAssignRecordsForPartSerialAndBUCombination ( String partNumber, String serialNumber, List<String> businessUnitList ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        List<GSerialAssign> gSerialAssign = queryList(GSerialAssign.class, conditions, session);
        return gSerialAssign;
    }
    
    public void saveGSerialAssign( GSerialAssign gSerialAssign, boolean updateRev, Session session, String user ) throws Exception {
        gSerialAssign.setWhoModified( user );
        gSerialAssign.setDateModified( dateUtils.getCurrentUTCDate() );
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
        if(gSerialAssign.getFromHost() == null) {
            gSerialAssign.setFromHost("F");
        }

        if ( updateRev ) {
            gSerialAssign.setRevision( getMaxRev( gSerialAssign ) );
        }
        
        session.saveOrUpdate( gSerialAssign );

        GSerialAssignAudit gSerialAssignAudit = new GSerialAssignAudit();
        BeanUtils.copyProperties( gSerialAssign, gSerialAssignAudit, PropertyHelper.getNullPropertyNames( gSerialAssign ) );
        session.saveOrUpdate( gSerialAssignAudit );

    }

    public void saveGSerialAssign ( GSerialAssign gSerialAssign, boolean updateRev ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        gSerialAssign.setWhoModified( "system" );
        gSerialAssign.setDateModified( dateUtils.getCurrentUTCDate() );
        if(gSerialAssign.getOpdatetime() == null){
            gSerialAssign.setOpdatetime( gSerialAssign.getDateModified() );
        }
        if(gSerialAssign.getLabelPrinted() == null){
            gSerialAssign.setLabelPrinted("F");
        }
        if ( gSerialAssign.getAssignRevision() == null ) {
            gSerialAssign.setAssignRevision( "A" );
        }
        if ( gSerialAssign.getIsCustSnAttachmentRevised() == null ) {
            gSerialAssign.setIsCustSnAttachmentRevised( "F" );
        }
        if ( gSerialAssign.getIsCustSnTextRevised() == null ) {
            gSerialAssign.setIsCustSnTextRevised( "F" );
        }
        if(gSerialAssign.getFromHost() == null) {
            gSerialAssign.setFromHost("F");
        }
        if ( updateRev ) {
            gSerialAssign.setRevision( getMaxRev( gSerialAssign ) );
        }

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
        NativeQuery query = session.createNativeQuery( sq1.toString() );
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "failureParent", null));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "failureParent", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        SnTransHist hist = querySingle(session, SnTransHist.class, conditions, groupQueryConditionList);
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
        NativeQuery query = session.createNativeQuery( sql.toString() );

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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "snsn"));

        List<SnTransCurr> snTransCurrList = queryList(SnTransCurr.class, conditions, orders, session);
        if (!snTransCurrList.isEmpty()) {
            return snTransCurrList.get(0);
        } else {
            return null;
        }
    }
    
    public List<SnTransCurr> getSnTranCurrRecordRecordListByPartNumberAndSerialList( String partNumber, List<String> serialNumberList, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getSnTranCurrRecordRecordListByPartNumberAndSerialList(partNumber, serialNumberList, businessUnit, session);
    }

    public List<SnTransCurr> getSnTranCurrRecordRecordListByPartNumberAndSerialList ( String partNumber, List<String> serialNumberList, String businessUnit, Session session ) {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "serialnum", serialNumberList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        
        List<SnTransCurr> snTransCurrList = queryList(SnTransCurr.class, conditions, session);
        return snTransCurrList;
    }

    public SnTransHist getSnTransHist ( String partNumber, String serialNumber, String businessUnit, String workOrder, Long stepOrder, Long stepOrderSub ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        conditions.add(new QueryCondition(ConditionType.EQ, "accepted", "T"));

        SnTransHist snTranHist = querySingle(session, SnTransHist.class, conditions);
        return snTranHist;
    }
    
    public List<SnTransHist> getSnTransHistForWoStep ( String workOrder, String businessUnit, String operation, Long stepOrder, Long subStepOrder, String controlMfg ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", subStepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "opControlManufacturing", controlMfg));

        List<SnTransHist> snTranHist = queryList(SnTransHist.class, conditions, session);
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

    // this function is being used by assignSerialNumbersToWO which is never being used
    public GOperation getOperation ( String operationCode, List<String> businessUnits ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        // could not test since there is no way to invoke this function
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        return querySingle(session, GOperation.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "custSerialNumber", custSerialNumber));
        if ( "P".equals( snUniqueOrSnPn ) ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }

        List<GSerialAssign> results = queryList(GSerialAssign.class, conditions, session);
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
            String opCode = EnumTypes.SERIAL_ASSIGNMENT_OPERATIONS.NOOP_FOUND.getValue();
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
                saveSnTransCurrWithBatch( snTransCurrRecord, null, null );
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

    public boolean reassignSerialNumbersToWO ( List<String> buList, String businessUnit, List<GSerialAssign> request, String partNumber, String partRevision, String workOrder, GOperation gOperation, String loginId, String workShift ) throws Exception {
        boolean result = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        GWorkOrders wo = workOrderDAO.getGWorkOrder(workOrder, buList);
        List<GWorkOrderOperationSteps> stepList = null;
        if(wo != null) {
            stepList = workOrderDAO.getGWorkOrderOperationSteps(wo.getWorkOrder(), wo.getBusinessUnit(), wo.getRouteRev(), Arrays.asList("W", "S"));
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
        String nextWorkCenter = null;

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
            nextWorkCenter = nextStep.getWorkCenter();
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
            GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit(businessUnit, session);

            for ( GSerialAssign gSerialAssign : request ) {
                if ( !isNull( gSerialAssign ) ) {
                    String partNumberAssociatedToSerial = gSerialAssign.getPartNumber();
                    gSerialAssign.setPartNumber(partNumber);
                    gSerialAssign.setFromHost(busUnit.getActivateOutSnAssignments());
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
                    snTransCurrRecord.setNextWorkCenter(nextWorkCenter);
                    if(revision == 0){
                        snTransCurrRecord.setOperresp(loginId);
                        snTransCurrRecord.setWorkShift(workShift);
                    }
                    saveSnTransCurrWithBatch( snTransCurrRecord, null, null );

                    if ("T".equals(busUnit.getActivateOutSnAssignments())) {
                        prepareAndCreateGHostSerialAssignment(session, gSerialAssign, wo.getHostOrganization(), snTransCurrRecord.getPrevWorkOrder());
                    }

                    //get SN_UPPER_LEVEL TRANSACTION
                    SnUpperLevel originalSnUpper = itemDAO.getSnUpperLevel( List.of(businessUnit), partNumberAssociatedToSerial, gSerialAssign.getSerialnum(), false);
                    SnUpperLevel newSnUpperLevel = new SnUpperLevel();
                    if ( originalSnUpper != null ) {
                        BeanUtils.copyProperties( originalSnUpper, newSnUpperLevel );
                        originalSnUpper.setRStatus( "I" );
                        newSnUpperLevel.setUlPartNumber( partNumber );
                        newSnUpperLevel.setSnUpperLevelPk( 0 );
                        newSnUpperLevel.setWorkOrder( workOrder );
                        BigDecimal newRev = new BigDecimal( ( newSnUpperLevel.getUlRev().intValue() ) ).add( new BigDecimal( "1.001" ) );
                        newSnUpperLevel.setUlRev( newRev );
                        snUpperLevelDAO.saveOrUpdateSnUpperLevel( originalSnUpper );
                        snUpperLevelDAO.saveOrUpdateSnUpperLevel( newSnUpperLevel );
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

            List<String> buList = new ArrayList<>();
            buList.add(businessUnit);
            GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit(businessUnit, session);
            GWorkOrders wo = workOrderDAO.getGWorkOrder(workOrder, buList);
            String opCode = EnumTypes.SERIAL_ASSIGNMENT_OPERATIONS.NOOP_FOUND.getValue();
            if (!isNullorEmpty(snSetup.getDfltUnAsgnOpcde())) {
                GOperation operation = operationDAO.getOperation(snSetup.getDfltUnAsgnOpcde(), buList);
                if (!isNull(operation)) {
                    opCode = snSetup.getDfltUnAsgnOpcde();
                }
            }
            for ( GSerialAssignDTO serialAssignment : request ) {
                GSerialAssign gSerialAssign = getGSerialAssignRecord( serialAssignment.getSerialNum(), partNumber, businessUnit );
                if ( !isNull( gSerialAssign ) ) {
                    GSerialAssign serialAssignToCopy = new GSerialAssign();
                    BeanUtils.copyProperties(gSerialAssign, serialAssignToCopy);
                    serialAssignToCopy.setLastOperation(opCode);
                    session.delete( gSerialAssign );
                    logger.info("Serial Number: " + gSerialAssign.getSerialnum() + " has been deleted.");
                    SnTransCurr snTransCurr = getSnTransCurr( snProcRequest, "", serialAssignment.getSerialNum() );
                    snTransCurr.setLastOperation( snSetup.getDfltUnAsgnOpcde() );
                    GOperation lastOperation = operationDAO.getOperation(snTransCurr.getLastOperation(),buList);
                    if(lastOperation != null && !TipUtils.isNumberNullOrZero(lastOperation.getRevision())) {
                        snTransCurr.setOpcodeRevision(lastOperation.getRevision());
                    } else {
                        snTransCurr.setOpcodeRevision(1L);
                    }
                    snTransCurr.setNextOperation( EnumTypes.SERIAL_ASSIGNMENT_OPERATIONS.NOOP_FOUND.getValue() );
                    snTransCurr.setNextOperationStepOrder( 0L );
                    snTransCurr.setNextOperationStepOrderSub( 0L );
                    if ("T".equals(busUnit.getActivateOutSnAssignments())) {
                        prepareAndCreateGHostSerialAssignment(session, serialAssignToCopy, wo.getHostOrganization(), snTransCurr.getPrevWorkOrder());
                    }
                    saveSnTransCurrWithBatch( snTransCurr , null, null );
                }

                List<GSerialAssignAudit> gSerialAssignAudit = getGSerialAssignAuditList(serialAssignment.getSerialNum(), partNumber, businessUnit);
                if ( !gSerialAssignAudit.isEmpty() ) {
                    for (GSerialAssignAudit serialAssignAudit : gSerialAssignAudit) {
                        session.delete(serialAssignAudit);
                    }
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
        NativeQuery query = session.createNativeQuery( sql );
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
                                                                           String planner, Date dateReleasedFrom, Date dateReleasedTo, Date schedCompDatefrom, Date schedCompDateTo, String businessUnit, List<String> businessUnitList, String checkProjectAccess, String loginId, String nextWorkCenter) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<String> itemTypeList = new ArrayList<>();
        if(!isNullorEmpty(itemTypeE) && "T".equals(itemTypeE)){
            itemTypeList.add("E");
        }
        if(!isNullorEmpty(itemTypeM) && "T".equals(itemTypeM)){
            itemTypeList.add("M");
        }
        if(!isNullorEmpty(itemTypeP) && "T".equals(itemTypeP)){
            itemTypeList.add("P");
        }
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "SELECT " +
                "SN_TRANS_CURR.SNSN,\n" +
                "SN_TRANS_CURR.SERIALNUM,\n" +
                "SN_TRANS_CURR.OPERATOR,\n" +
                "SN_TRANS_CURR.OPDATETIME,\n" +
                "SN_TRANS_CURR.PART_NUMBER,\n" +
                "SN_TRANS_CURR.PART_REVISION,\n" +
                "SN_TRANS_CURR.WORK_ORDER,\n" +
                "SN_TRANS_CURR.LAST_OPERATION,\n" +
                "SN_TRANS_CURR.PASS_FAIL,\n" +
                "SN_TRANS_CURR.NEXT_OPERATION,\n" +
                "SN_TRANS_CURR.R_STATUS,\n" +
                "SN_TRANS_CURR.NCSN,\n" +
                "SN_TRANS_CURR.BUSINESS_UNIT,\n" +
                "SN_TRANS_CURR.PREV_WORK_ORDER,\n" +
                "SN_TRANS_CURR.NCNUMBER,\n" +
                "SN_TRANS_CURR.NC_LETTER,\n" +
                "SN_TRANS_CURR.LINE_QTY,\n" +
                "SN_TRANS_CURR.WORK_CENTER,\n" +
                "SN_TRANS_CURR.DATE_CODE,\n" +
                "SN_TRANS_CURR.ACCEPTED,\n" +
                "SN_TRANS_CURR.DATE_CODE_QUANTITY,\n" +
                "SN_TRANS_CURR.LOT_CODE,\n" +
                "SN_TRANS_CURR.REVISION,\n" +
                "SN_TRANS_CURR.WHO_MODIFIED,\n" +
                "SN_TRANS_CURR.DATE_MODIFIED,\n" +
                "SN_TRANS_CURR.STORED_UID,\n" +
                "SN_TRANS_CURR.RAW_UID,\n" +
                "SN_TRANS_CURR.CONCATENATED_UID,\n" +
                "SN_TRANS_CURR.STEP_ORDER,\n" +
                "SN_TRANS_CURR.HEAT_CODE,\n" +
                "SN_TRANS_CURR.FROM_HOST,\n" +
                "SN_TRANS_CURR.HOST_MRP_TYPE,\n" +
                "SN_TRANS_CURR.HOST_ORGANIZATION,\n" +
                "SN_TRANS_CURR.HOST_LAST_IMPORT_DATE,\n" +
                "SN_TRANS_CURR.TRACE_CODE,\n" +
                "SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER,\n" +
                "SN_TRANS_CURR.LOCATE_CODE,\n" +
                "SN_TRANS_CURR.FACTORY_CODE,\n" +
                "SN_TRANS_CURR.STEP_ORDER_SUB,\n" +
                "SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB,\n" +
                "SN_TRANS_CURR.REWORK_STEP,\n" +
                "SN_TRANS_CURR.UID_CONFIRMED,\n" +
                "SN_TRANS_CURR.DATE_UID_CONFIRMED,\n" +
                "SN_TRANS_CURR.WHO_UID_CONFIRMED,\n" +
                "SN_TRANS_CURR.OP_CONTROL_INSPECTION,\n" +
                "SN_TRANS_CURR.OP_CONTROL_MANUFACTURING,\n" +
                "SN_TRANS_CURR.OP_CONTROL_OSP,\n" +
                "SN_TRANS_CURR.SN_TRANS_CURR_PK,\n" +
                "SN_TRANS_CURR.OPCODE_REVISION,\n" +
                "SN_TRANS_CURR.SUPERVISOR,\n" +
                "SN_TRANS_CURR.COMMENTS_MTSN,\n" +
                "SN_TRANS_CURR.ATTACHMENT_GRP,\n" +
                    "       G_ITEM_MASTER.ITEM_TYPE,\n" +
                    "       G_WORK_ORDERS.PROJECT,\n" +
                    "       G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED,\n" +
                    "       G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED,\n" +
                    "       G_WORK_ORDERS.PLANNER,\n" +
                    "       G_WORK_ORDERS.JOBDATE,\n" +
                    "       G_WORK_ORDERS.SCH_COMPLETE_DATE,\n" +
                    "       G_WORK_ORDERS.WORK_ORDER_STATUS,\n" +
                    "       SFE_PRIORITY.PRIORITY,\n" +
                    "       SN_TRANS_CURR.NEXT_WORK_CENTER\n" +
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
        if(!isNull(itemTypeList) && !itemTypeList.isEmpty()){
            sql.append(" AND (G_ITEM_MASTER.ITEM_TYPE IN (:itemTypeList)) \n");
        }
        if(!isNullorEmpty(nextWorkCenter)){
            if(nextWorkCenter.contains("%") || nextWorkCenter.contains("_")){
                sql.append(" AND (SN_TRANS_CURR.NEXT_WORK_CENTER like :nextWorkCenter) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_CURR.NEXT_WORK_CENTER = :nextWorkCenter) \n");
            }
        }
        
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
        if(!isNull(itemTypeList) && !itemTypeList.isEmpty()){
            query.setParameterList("itemTypeList", itemTypeList);
        }
        if(!isNullorEmpty(nextWorkCenter)){
            query.setParameter("nextWorkCenter", nextWorkCenter);
        }
        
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

    public SnTransCurr getSnTransCurrRec (String businessUnit, long snsn) {
        Session session = sessionFactory.getCurrentSession();
        return getSnTransCurrRec(businessUnit, snsn, session);
    }
    
    public SnTransCurr getSnTransCurrRec (String businessUnit, long snsn, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        SnTransCurr snTranCurr = querySingle(session, SnTransCurr.class, conditions);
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


        List<SnTransCurrAudit> snTransCurrAuditList = new ArrayList<>();

        StringBuilder sql = new StringBuilder();

        sql.append("SELECT SN_TRANS_CURR_AUDIT.SNSN, \n");
        sql.append("SN_TRANS_CURR_AUDIT.SERIALNUM, \n");
        sql.append("SN_TRANS_CURR_AUDIT.OPERATOR, \n");
        sql.append("SN_TRANS_CURR_AUDIT.OPDATETIME, \n");
        sql.append("SN_TRANS_CURR_AUDIT.PART_NUMBER, \n");
        sql.append("SN_TRANS_CURR_AUDIT.PART_REVISION, \n");
        sql.append("SN_TRANS_CURR_AUDIT.WORK_ORDER, \n");
        sql.append("SN_TRANS_CURR_AUDIT.LAST_OPERATION, \n");
        sql.append("SN_TRANS_CURR_AUDIT.PASS_FAIL, \n");
        sql.append("SN_TRANS_CURR_AUDIT.NEXT_OPERATION, \n");
        sql.append("SN_TRANS_CURR_AUDIT.R_STATUS, \n");
        sql.append("SN_TRANS_CURR_AUDIT.NCSN, \n");
        sql.append("SN_TRANS_CURR_AUDIT.BUSINESS_UNIT, \n");
        sql.append("SN_TRANS_CURR_AUDIT.PREV_WORK_ORDER, \n");
        sql.append("SN_TRANS_CURR_AUDIT.NCNUMBER, \n");
        sql.append("SN_TRANS_CURR_AUDIT.NC_LETTER, \n");
        sql.append("SN_TRANS_CURR_AUDIT.LINE_QTY, \n");
        sql.append("SN_TRANS_CURR_AUDIT.WORK_CENTER, \n");
        sql.append("SN_TRANS_CURR_AUDIT.DATE_CODE, \n");
        sql.append("SN_TRANS_CURR_AUDIT.ACCEPTED, \n");
        sql.append("SN_TRANS_CURR_AUDIT.DATE_CODE_QUANTITY, \n");
        sql.append("SN_TRANS_CURR_AUDIT.LOT_CODE, \n");
        sql.append("SN_TRANS_CURR_AUDIT.REVISION, \n");
        sql.append("SN_TRANS_CURR_AUDIT.WHO_MODIFIED, \n");
        sql.append("SN_TRANS_CURR_AUDIT.DATE_MODIFIED, \n");
        sql.append("SN_TRANS_CURR_AUDIT.STORED_UID, \n");
        sql.append("SN_TRANS_CURR_AUDIT.RAW_UID, \n");
        sql.append("SN_TRANS_CURR_AUDIT.CONCATENATED_UID, \n");
        sql.append("SN_TRANS_CURR_AUDIT.STEP_ORDER, \n");
        sql.append("SN_TRANS_CURR_AUDIT.HEAT_CODE, \n");
        sql.append("SN_TRANS_CURR_AUDIT.FROM_HOST, \n");
        sql.append("SN_TRANS_CURR_AUDIT.HOST_MRP_TYPE, \n");
        sql.append("SN_TRANS_CURR_AUDIT.HOST_ORGANIZATION, \n");
        sql.append("SN_TRANS_CURR_AUDIT.HOST_LAST_IMPORT_DATE, \n");
        sql.append("SN_TRANS_CURR_AUDIT.TRACE_CODE, \n");
        sql.append("SN_TRANS_CURR_AUDIT.NEXT_OPERATION_STEP_ORDER, \n");
        sql.append("SN_TRANS_CURR_AUDIT.LOCATE_CODE, \n");
        sql.append("SN_TRANS_CURR_AUDIT.FACTORY_CODE, \n");
        sql.append("SN_TRANS_CURR_AUDIT.STEP_ORDER_SUB, \n");
        sql.append("SN_TRANS_CURR_AUDIT.NEXT_OPERATION_STEP_ORDER_SUB, \n");
        sql.append("SN_TRANS_CURR_AUDIT.REWORK_STEP, \n");
        sql.append("SN_TRANS_CURR_AUDIT.UID_CONFIRMED, \n");
        sql.append("SN_TRANS_CURR_AUDIT.DATE_UID_CONFIRMED, \n");
        sql.append("SN_TRANS_CURR_AUDIT.WHO_UID_CONFIRMED, \n");
        sql.append("SN_TRANS_CURR_AUDIT.OP_CONTROL_INSPECTION, \n");
        sql.append("SN_TRANS_CURR_AUDIT.OP_CONTROL_MANUFACTURING, \n");
        sql.append("SN_TRANS_CURR_AUDIT.OP_CONTROL_OSP, \n");
        sql.append("SN_TRANS_CURR_AUDIT.SN_TRANS_CURR_PK, \n");
        sql.append("SN_TRANS_CURR_AUDIT.SN_TRANS_CURR_AUDIT_PK, \n");
        sql.append("SN_TRANS_CURR_AUDIT.OPCODE_REVISION, \n");
        sql.append("SN_TRANS_CURR_AUDIT.SUPERVISOR, \n");
        sql.append("SN_TRANS_CURR_AUDIT.COMMENTS_MTSN, \n");
        sql.append("SN_TRANS_CURR_AUDIT.ATTACHMENT_GRP, \n");
        sql.append("G_WORK_ORDERS.WORK_ORDER_STATUS \n");
        sql.append("FROM  SN_TRANS_CURR_AUDIT");
        sql.append(" LEFT JOIN G_WORK_ORDERS ON ( ");
        sql.append("SN_TRANS_CURR_AUDIT.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        sql.append("AND SN_TRANS_CURR_AUDIT.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER) \n");
        sql.append("WHERE SN_TRANS_CURR_AUDIT.BUSINESS_UNIT = :busUnit  AND \n");
        sql.append("SN_TRANS_CURR_AUDIT.SNSN = :serialNumber \n");
        sql.append("ORDER BY SN_TRANS_CURR_AUDIT.REVISION DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("serialNumber", snsn);
        query.setParameter("busUnit", businessUnit);

        List<Object[]> records = query.list();

        for(Object item[]: records) {
            int i=0;
            SnTransCurrAudit snTransCurrAudit = new SnTransCurrAudit();
            snTransCurrAudit.setSnsn((item[i] != null ? ((BigDecimal)item[i]).longValue() : 0));
            i++;
            snTransCurrAudit.setSerialnum((String) item[i++]);
            snTransCurrAudit.setOperator((String) item[i++]);
            snTransCurrAudit.setOpdatetime((Date) item[i++]);
            snTransCurrAudit.setPartNumber((String) item[i++]);
            snTransCurrAudit.setPartRevision((String) item[i++]);
            snTransCurrAudit.setWorkOrder((String) item[i++]);
            snTransCurrAudit.setLastOperation((String) item[i++]);
            snTransCurrAudit.setPassFail((String) item[i++]);
            snTransCurrAudit.setNextOperation((String) item[i++]);
            snTransCurrAudit.setRStatus((String) item[i++]);
            snTransCurrAudit.setNcsn((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setBusinessUnit((String) item[i++]);
            snTransCurrAudit.setPrevWorkOrder((String) item[i++]);
            snTransCurrAudit.setNcnumber((String) item[i++]);
            snTransCurrAudit.setNcLetter((String) item[i++]);
            snTransCurrAudit.setLineQty((item[i] != null ? ((BigDecimal) item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setWorkCenter((String) item[i++]);
            snTransCurrAudit.setDateCode((String) item[i++]);
            snTransCurrAudit.setAccepted((String) item[i++]);
            snTransCurrAudit.setDateCodeQuantity((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setLotCode((String) item[i++]);
            snTransCurrAudit.setRevision((item[i] != null ? ((BigDecimal)item[i]) .longValue() : 0L));
            i++;
            snTransCurrAudit.setWhoModified((String) item[i++]);
            snTransCurrAudit.setDateModified((Date) item[i++]);
            snTransCurrAudit.setStoredUid((String) item[i++]);
            snTransCurrAudit.setRawUid((String) item[i++]);
            snTransCurrAudit.setConcatenatedUid((String) item[i++]);
            snTransCurrAudit.setStepOrder((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setHeatCode((String) item[i++]);
            snTransCurrAudit.setFromHost((String) item[i++]);
            snTransCurrAudit.setHostMrpType((String) item[i++]);
            snTransCurrAudit.setHostOrganization((String) item[i++]);
            snTransCurrAudit.setHostLastImportDate((Date) item[i++]);
            snTransCurrAudit.setTraceCode((String) item[i++]);
            snTransCurrAudit.setNextOperationStepOrder((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setLocateCode((String) item[i++]);
            snTransCurrAudit.setFactoryCode((String) item[i++]);
            snTransCurrAudit.setStepOrderSub((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setNextOperationStepOrderSub((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setReworkStep((String) item[i++]);
            snTransCurrAudit.setUidConfirmed((String) item[i++]);
            snTransCurrAudit.setDateUidConfirmed((Date) item[i++]);
            snTransCurrAudit.setWhoUidConfirmed((String) item[i++]);
            snTransCurrAudit.setOpControlInspection((String) item[i++]);
            snTransCurrAudit.setOpControlManufacturing((String) item[i++]);
            snTransCurrAudit.setOpControlOsp((String) item[i++]);
            snTransCurrAudit.setSnTransCurrPk((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setSnTransCurrAuditPk((item[i] != null ? ((BigDecimal)item[i]).longValue() : 0L));
            i++;
            snTransCurrAudit.setOpcodeRevision((item[i] != null ? ((BigDecimal)item[i]).longValue() : 0L));
            i++;
            snTransCurrAudit.setSupervisor((String) item[i++]);
            snTransCurrAudit.setCommentsMtsn((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setAttachmentGrp((item[i] != null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransCurrAudit.setWorkOrderStatus((String) item[i++]);
            snTransCurrAudit.setNextWorkCenter((String) item[i]);
            snTransCurrAuditList.add(snTransCurrAudit);
        }
        return snTransCurrAuditList;
    }
    
    public SnTransHist getSnTransHistRecord(long snsn, String businessUnit, Session session){
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        SnTransHist record = querySingle(session, SnTransHist.class, conditions);
        return record;
    }
    
    public void updateSnTransHistRecord ( SnTransHist snTransHist, boolean isDelete, String whoModified, boolean isCreate ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId zNextIdNonconform = null;
        if(snTransHist.getSnsn()== 0) {
            zNextIdNonconform = getNext("SN_TRANS_HIST", snTransHist.getBusinessUnit(), "SNSN");
            snTransHist.setSnsn(zNextIdNonconform.getNextId());
        }
        try {
            SnTransHistAudit snTransHistAudit = new SnTransHistAudit();
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if(isDelete){
                snTransHist.setRStatus("I");
            }
            snTransHist.setWhoModified(whoModified);
            if (!isCreate) {
                snTransHist.setRevision(snTransHist.getRevision() + 1);
            }
            snTransHist.setDateModified(dateUtils.getCurrentUTCDate());
            PropertyHelper.copyProperties( snTransHist, snTransHistAudit );
            session.saveOrUpdate(snTransHist);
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

        StringBuilder sql = new StringBuilder();

        sql.append("SELECT SN_TRANS_HIST_AUDIT.PART_NUMBER, \n");
        sql.append("SN_TRANS_HIST_AUDIT.SERIALNUM, \n");
        sql.append("SN_TRANS_HIST_AUDIT.OPERATOR, \n");
        sql.append("SN_TRANS_HIST_AUDIT.OPDATETIME, \n");
        sql.append("SN_TRANS_HIST_AUDIT.WORK_ORDER, \n");
        sql.append("SN_TRANS_HIST_AUDIT.PART_REV, \n");
        sql.append("SN_TRANS_HIST_AUDIT.OPCODE_REVISION, \n");
        sql.append("SN_TRANS_HIST_AUDIT.STEP_ORDER, \n");
        sql.append("SN_TRANS_HIST_AUDIT.STEP_ORDER_SUB, \n");
        sql.append("SN_TRANS_HIST_AUDIT.OP_CONTROL_INSPECTION, \n");
        sql.append("SN_TRANS_HIST_AUDIT.OP_CONTROL_MANUFACTURING, \n");
        sql.append("SN_TRANS_HIST_AUDIT.OP_CONTROL_OSP, \n");
        sql.append("SN_TRANS_HIST_AUDIT.NEXT_OPERATION, \n");
        sql.append("SN_TRANS_HIST_AUDIT.NEXT_OPERATION_STEP_ORDER, \n");
        sql.append("SN_TRANS_HIST_AUDIT.NEXT_OPERATION_STEP_ORDER_SUB, \n");
        sql.append("SN_TRANS_HIST_AUDIT.FACTORY_CODE, \n");
        sql.append("SN_TRANS_HIST_AUDIT.LOCATE_CODE, \n");
        sql.append("SN_TRANS_HIST_AUDIT.NCSN, \n");
        sql.append("SN_TRANS_HIST_AUDIT.WORK_CENTER, \n");
        sql.append("SN_TRANS_HIST_AUDIT.REVISION, \n");
        sql.append("SN_TRANS_HIST_AUDIT.WHO_MODIFIED, \n");
        sql.append("SN_TRANS_HIST_AUDIT.STORED_UID, \n");
        sql.append("SN_TRANS_HIST_AUDIT.CONCATENATED_UID, \n");
        sql.append("SN_TRANS_HIST_AUDIT.LINE_QTY, \n");
        sql.append("SN_TRANS_HIST_AUDIT.HEAT_CODE, \n");
        sql.append("SN_TRANS_HIST_AUDIT.DATE_CODE, \n");
        sql.append("SN_TRANS_HIST_AUDIT.LOT_CODE, \n");
        sql.append("SN_TRANS_HIST_AUDIT.TRACE_CODE, \n");
        sql.append("G_WORK_ORDERS.WORK_ORDER_STATUS, \n");
        sql.append("SN_TRANS_HIST_AUDIT.NEXT_WORK_CENTER \n");
        sql.append("FROM  SN_TRANS_HIST_AUDIT");
        sql.append(" LEFT JOIN G_WORK_ORDERS ON ( ");
        sql.append("SN_TRANS_HIST_AUDIT.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        sql.append("AND SN_TRANS_HIST_AUDIT.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER) \n");
        sql.append("WHERE SN_TRANS_HIST_AUDIT.BUSINESS_UNIT = :busUnit  AND \n");
        sql.append("SN_TRANS_HIST_AUDIT.SNSN = :serialNumber \n");
        sql.append("ORDER BY SN_TRANS_HIST_AUDIT.REVISION DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("serialNumber", snsn);
        query.setParameter("busUnit", businessUnit);
        List<Object[]> records = query.list();

        List<SnTransHistAudit> snTransHistAuditList = new ArrayList<>();

        for(Object item[]: records) {
            int i = 0;
            SnTransHistAudit snTransHistAudit = new SnTransHistAudit();
            snTransHistAudit.setPartNumber((String) item[i++]);
            snTransHistAudit.setSerialnum((String) item[i++]);
            snTransHistAudit.setOperator((String) item[i++]);
            snTransHistAudit.setOpdatetime((Date) item[i++]);
            snTransHistAudit.setWorkOrder((String) item[i++]);
            snTransHistAudit.setPartRev((String) item[i++]);
            snTransHistAudit.setOpcodeRevision((item[i]!= null ? ((BigDecimal)item[i]).longValue() : 0L));
            i++;
            snTransHistAudit.setStepOrder((item[i]!= null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransHistAudit.setStepOrderSub((item[i]!= null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransHistAudit.setOpControlInspection((String) item[i++]);
            snTransHistAudit.setOpControlManufacturing((String) item[i++]);
            snTransHistAudit.setOpControlOsp((String) item[i++]);
            snTransHistAudit.setNextOperation((String) item[i++]);
            snTransHistAudit.setNextOperationStepOrder((item[i]!= null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransHistAudit.setNextOperationStepOrderSub((item[i]!= null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransHistAudit.setFactoryCode((String) item[i++]);
            snTransHistAudit.setLocateCode((String) item[i++]);
            snTransHistAudit.setNcsn((item[i]!= null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransHistAudit.setWorkCenter((String) item[i++]);
            snTransHistAudit.setRevision((item[i]!= null ? ((BigDecimal)item[i]).longValue() : 0L));
            i++;
            snTransHistAudit.setWhoModified((String) item[i++]);
            snTransHistAudit.setStoredUid((String) item[i++]);
            snTransHistAudit.setConcatenatedUid((String) item[i++]);
            snTransHistAudit.setLineQty((item[i]!= null ? ((BigDecimal)item[i]).longValue() : null));
            i++;
            snTransHistAudit.setHeatCode((String) item[i++]);
            snTransHistAudit.setDateCode((String) item[i++]);
            snTransHistAudit.setLotCode((String) item[i++]);
            snTransHistAudit.setTraceCode((String) item[i++]);
            snTransHistAudit.setWorkOrderStatus((String) item[i++]);
            snTransHistAudit.setNextWorkCenter((String) item[i]);
            snTransHistAuditList.add(snTransHistAudit);
        }

        return snTransHistAuditList;
    }
    
    public List<SnTransHist> getSnTransHistList(String serialnum, String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialnum));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        List<SnTransHist> records = queryList(SnTransHist.class, conditions, session);
        return records;
    }

    public Long saveGHostSerialAssignment ( GHostSerialAssignments hostSerialAssign, Session session ) throws Exception {
        Long response = Long.valueOf( 0 );
        ZNextId zNextId = getNext( "G_HOST_SERIAL_ASSIGNMENTS", hostSerialAssign.getBusinessUnit(), "TRANS_ID" );
        hostSerialAssign.setTransId(zNextId.getNextId() );
        session.save( hostSerialAssign );
        response = hostSerialAssign.getTransId();
        return response;
    }

    public SnProcResponseDTO executeSnProc(SnProcRequestDTO aRequest, boolean isInsertOutbound, boolean isFromInterface) throws Exception {
        return executeSnProc(aRequest, isInsertOutbound, isFromInterface, null);
    }
    
    // method moved from SnProcService -> SnProcDAO
    public SnProcResponseDTO executeSnProc(SnProcRequestDTO aRequest, boolean isInsertOutbound, boolean isFromInterface,
                                           StgWorkOrder workOrder) throws Exception {
        SnProcResponseDTO responseDTO = new SnProcResponseDTO();
        initializeSetup(aRequest);
        SnTransSnDTO snTransSnDTO = new SnTransSnDTO();
        //JPC 4/13/16 ID#32344 Per review with jmw at this point there is nothing the web user can do if a validation fails here.  
        // Plus all this data that is checked except defect code from NC is from Proficy. 
//        if (!validateSnProcData(aRequest)) {
//            responseDTO.setMessage(aRequest.getMessage());
//            return responseDTO;
//        }
                
        try {
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aRequest.getBusinessUnit());
            List<TestInspectDTO> testInspectList = testInspectListDAO.getTestInspectList(aRequest.getWorkOrder(), aRequest.getOperationCode(), aRequest.getStepOrder() == null? "" : Long.toString(aRequest.getStepOrder()), aRequest.getStepOrderSub() == null? "" : Long.toString(aRequest.getStepOrderSub()), aRequest.getBusinessUnit(), gBusinessUnit.getParentBu(), aRequest.getSerialnum());

            //Create G_HOST_TRANS record for this test/inspection.
            long currHostTransPk = 0;
            GOperation operation = null;
            if (aRequest.getOperationCode() != null) {
                List<String> businessUnits = new ArrayList<>();
                businessUnits.add(gBusinessUnit.getBusinessUnit());
                businessUnits.add(gBusinessUnit.getParentBu());
                operation = operationDAO.getOperation(aRequest.getOperationCode(), businessUnits);
                if (operation != null && !isNullorEmpty(operation.getHostMrpType())) {
                    currHostTransPk = insertOutBoundSnHeader(aRequest, isInsertOutbound);
                }
            } else {
                currHostTransPk = insertOutBoundSnHeader(aRequest, isInsertOutbound);
            }
            
            //If the serial number array is null or empty, then fill it with one record where the serial number is empty string.
            if (aRequest.getSerialnum() == null) {
                List<String> serialList = new ArrayList();
                serialList.add("");
                aRequest.setSerialnum(serialList);
            } else if (aRequest.getSerialnum().isEmpty()) {
                aRequest.getSerialnum().add("");
            }
            for(String serialnum : aRequest.getSerialnum()){
                try {
                    if(testInspectList.size() > 0 && !(("").equals(serialnum))){
                        for(TestInspectDTO obj: testInspectList){
                            if(obj.getSerialnum().equals(serialnum)){
                               aRequest.setReinspect(true);
                            }else{
                               aRequest.setReinspect(false);
                            }
                        }

                    } else if (testInspectList.size() > 0) {
                        TestInspectDTO firstTestInspectRecord = testInspectList.get(0);
                        if(firstTestInspectRecord != null && firstTestInspectRecord.getDateCodeQuantity() != null && firstTestInspectRecord.getDateCodeQuantity() > 0L &&
                                 "0".equals(firstTestInspectRecord.getDefectnum())) {
                            GWorkOrders wo = workOrderDAO.getGWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit());
                            if (wo != null && wo.getOrderQty().compareTo(BigDecimal.ONE) == 0) {
                                aRequest.setReinspect(true);
                            }
                        }
                    }
                    snTransSnDTO = processSerialNumber(aRequest, serialnum, isFromInterface,
                            "T".equals(gBusinessUnit.getActivateOutSnAssignments()), workOrder);
                    if(snTransSnDTO.getRevision() == null) {
                        Long ones = Long.valueOf(1L);
                        snTransSnDTO.setRevision(ones);
                    }
                } catch (Throwable ex) {
                    ex.printStackTrace();
                    responseDTO = new SnProcResponseDTO();
                    responseDTO.setIsSuccess(false);
                    responseDTO.setMessage(ex.toString());
                    responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    java.util.logging.Logger.getLogger(SnProcDAO.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
                    Exception exception = new Exception(ex);
                    throw exception;                    
                }
                if(!snTransSnDTO.getIsSuccess()){
                    responseDTO.setIsSuccess(snTransSnDTO.getIsSuccess());
                    responseDTO.setMessage(snTransSnDTO.getMessage());
                    responseDTO.setMessageType(snTransSnDTO.getMessageType());
                    return responseDTO;
                } else {
                    if (isNull(responseDTO.getSnTransSnDTOList())){
                        List<SnTransSnDTO> newList = new ArrayList();
                        newList.add(snTransSnDTO);
                        responseDTO.setSnTransSnDTOList(newList);
                    } else {
                        responseDTO.getSnTransSnDTOList().add(snTransSnDTO);
                    }
                }
                if(isInsertOutbound && !"".equals(serialnum) && currHostTransPk != 0){
                    insertOutBoundSnDisp(aRequest, serialnum, currHostTransPk);
                }
            }
        } catch(Throwable ex){
            ex.printStackTrace();
            responseDTO.setMessage(ex.toString());
            java.util.logging.Logger.getLogger(SnProcDAO.class.getName()).log(java.util.logging.Level.SEVERE, null, ex);
            Exception exception = new Exception(ex);
            throw exception;
        }
        return responseDTO;
    }
    
    private void initializeSetup(SnProcRequestDTO aRequest){
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, SnProcRequestDTO.class));
        }
        snSetup = snSetupDAO.getSnSetup(aRequest.getBusinessUnit());
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(aRequest.getBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aRequest.getBusinessUnit());
        List<String> businessUnits = new ArrayList();
        businessUnits.add(aRequest.getBusinessUnit());
        businessUnits.add(gBusinessUnit.getParentBu());

        GOperation gOperation = operationDAO.getOperation(aRequest.getOperationCode(), businessUnits); 
        inspectionOperation = gOperation != null && Objects.equals(gOperation.getOpControlInspection(), "T");
        if ((gOperation != null) && (gOperation.getRevision() > 0)) {
            aRequest.setOpcodeRevision(gOperation.getRevision());
        } else {
            aRequest.setOpcodeRevision(1L);
        }
    }
    
    private long insertOutBoundSnHeader(SnProcRequestDTO aRequest, boolean isInsertOutbound) throws SQLException, Exception{
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        String woHostOrg = "";
        if (isInsertOutbound && inspectionOperation && "SNTI".equals(aRequest.getTransactionType())) {
            Date currentDBDate = dateUtils.getCurrentUTCDate();
            GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit());
            String mrpTypeForTimeZoneConversion = "";
            if (gWorkOrder != null) {
                woHostOrg = gWorkOrder.getHostOrganization();
                mrpTypeForTimeZoneConversion = gWorkOrder.getHostMrpType();
            }
            GHostTrans gHostTrans = new GHostTrans();
            gHostTrans.setModuleCode("SN");
            gHostTrans.setQaOrderNumber(aRequest.getWorkOrder());
            gHostTrans.setBusinessUnit(aRequest.getBusinessUnit());
            gHostTrans.setOperationCode(aRequest.getOperationCode());
            gHostTrans.setStepOrder(aRequest.getStepOrder());
            gHostTrans.setStepOrderSub(aRequest.getStepOrderSub());
            gHostTrans.setPartNumber(aRequest.getPartNumber());
            gHostTrans.setPartRevision(aRequest.getPartRevision());
            gHostTrans.setPersonnelId(aRequest.getPersonnelId());
            gHostTrans.setHostOrganization(woHostOrg);
            gHostTrans.setOpControlInspection("T");
            gHostTrans.setOpControlManufacturing("F");
            gHostTrans.setOpControlOsp("F");
            gHostTrans.setTranstat("R");
//              gHostTrans.setInspId(ipsn);
            gHostTrans.setDateModified(currentDBDate);
            gHostTrans.setDateCompleted(currentDBDate);
            gHostTrans.setInspBy(aRequest.getLoginId());

            gHostTrans.setOrigLotQty(new BigDecimal(aRequest.getDateCodeQuantity()));
            gHostTrans.setQtyScrap(new BigDecimal(0L));
            gHostTrans.setQtyDestroyed(new BigDecimal(0L));

            if (aRequest.getDefectCode() != null && !aRequest.getDefectCode().equals("0")){
                if (!isNull(aRequest.getNcsn()) && aRequest.getNcsn() != 0){
                    gHostTrans.setNcsn(aRequest.getNcsn());
                    gHostTrans.setNcnumber(aRequest.getNcnumber());
                    gHostTrans.setNcSummary(aRequest.getNcSummary());
                    gHostTrans.setQtyAccepted(new BigDecimal(0L));
                    gHostTrans.setQtyMrb(new BigDecimal(aRequest.getDefectQty()));
                    gHostTrans.setQtyRejected(new BigDecimal(0L));
                } else {
                    gHostTrans.setQtyAccepted(new BigDecimal(0L));
                    gHostTrans.setQtyMrb(new BigDecimal(0L));
                    gHostTrans.setQtyRejected(new BigDecimal(aRequest.getDateCodeQuantity()));
                }
            } else {
                gHostTrans.setQtyAccepted(new BigDecimal(aRequest.getDateCodeQuantity()));
                gHostTrans.setQtyMrb(new BigDecimal(0L));
                gHostTrans.setQtyRejected(new BigDecimal(0L));
            }
            if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpTypeForTimeZoneConversion)) {
                interfaceDAO.convertTimeZoneForGHostTrans(gHostTrans);
            }
            logger.log(Level.DEBUG, "save gHostTrans data");
            return inspectionDAO.saveGHostTrans(gHostTrans);
        }
        return 0;
    }
    
    private SnTransSnDTO processSerialNumber(SnProcRequestDTO aRequest, String serialNum, boolean isFromInterface,
                                             boolean createOutboundSerial, StgWorkOrder workOrder) throws Exception{
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        SnTransSnDTO responseDTO = new SnTransSnDTO();
        String result;
//        String nextOp;
        Long assetId = 0L;
        SnTransCurr snTransCurr = this.getSnTransCurr(aRequest, StringHelper.denull(snSetup.getDfltReAsgnOpcde()), serialNum);
        if (snTransCurr == null) {
            snTransCurr = new SnTransCurr();
            PropertyHelper.copyProperties(aRequest, snTransCurr);
            snTransCurr.setSerialnum(serialNum);
            snTransCurr.setOperator(aRequest.getLoginId());
            snTransCurr.setOperresp(aRequest.getLoginId());
            if(!isNullorEmpty(aRequest.getLoginId())){
                AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(aRequest.getLoginId(), aRequest.getBusinessUnit());
                snTransCurr.setWorkShift(acIdsBum.getWorkShift());
            }
            snTransCurr.setLineQty(0L);
        }

        OperationStepDTO nextOp = getNextOperation(aRequest, snTransCurr.getWorkOrder());
        if (Objects.equals(aRequest.getOperationCode(), snSetup.getDfltLabelOpCode())) {
            result = validateSNPNAssign(aRequest, serialNum);
            if (!result.isEmpty()) {
                responseDTO.setMessage(result);
                responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                responseDTO.setIsSuccess(false);
                return responseDTO;
            }
            
            if (this.isAssetManaged(aRequest)) {
                assetId = this.getAssetId(aRequest);
                if (assetId == 0) {
                    responseDTO.setMessage("Warning: Unable to generate a random Asset Number due to "
                            + "the upper and lower limits being too restrictive. " 
                            + " Please adjust your limits in the Business Unit Maintenance Screen."
                            + " Serial Number: " + serialNum
                            + " Part Number: " + aRequest.getPartNumber()
                            + " Business Unit: " + aRequest.getBusinessUnit()
                            + aRequest.getMessage());
                    responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    responseDTO.setIsSuccess(false);
                    return responseDTO;
                }
            }
            
            long revision = this.getMaxRev(serialNum, aRequest.getPartNumber(), aRequest.getBusinessUnit());
            GSerialAssign serialAssign = this.getGSerialAssign(aRequest, serialNum);
            if (serialAssign == null) {
                serialAssign = new GSerialAssign();
                PropertyHelper.copyProperties(aRequest, serialAssign, PropertyHelper.getNullPropertyNames(aRequest));
            }
            serialAssign.setRevision(revision);
            serialAssign.setWhoModified("system");
            serialAssign.setDateModified(dateUtils.getCurrentUTCDate());
            serialAssign.setOperator(aRequest.getOperator());
            serialAssign.setAssetNumber(assetId);
            serialAssign.setLastOperation(aRequest.getOperationCode());
            serialAssign.setSerialnum(serialNum);
            serialAssign.setCustSnMtsn(0L);
            serialAssign.setCustSnAttachmentGrp(0L);
            serialAssign.setIsCustSnTextRevised("F");
            serialAssign.setIsCustSnAttachmentRevised("F");
            try {
                this.saveGSerialAssign(serialAssign, false);
                if (createOutboundSerial) {
                    prepareAndCreateGHostSerialAssignment(serialAssign, isNull(workOrder) ? null : workOrder.getHostOrganization(),
                            snTransCurr.getPrevWorkOrder());
                }
            } catch (Throwable e) {
                e.printStackTrace();
                Exception exception = new Exception(e);
                throw exception;
            }
        }
        snTransCurr.setOperator(aRequest.getOperator());
        snTransCurr.setWhoModified(aRequest.getLoginId());
        snTransCurr.setLastOperation(aRequest.getOperationCode());
        if(!TipUtils.isNumberNullOrZero(aRequest.getOpcodeRevision())) {
            snTransCurr.setOpcodeRevision(aRequest.getOpcodeRevision());
        } else {
            snTransCurr.setOpcodeRevision(1L);
        }
        snTransCurr.setNextWorkCenter(nextOp.getWorkCenter());
        snTransCurr.setNextOperation(nextOp.getOperationCode());
        if (EnumTypes.SERIAL_ASSIGNMENT_OPERATIONS.NOOP_FOUND.getValue().equals(nextOp.getOperationCode())
                || isNullorEmpty(nextOp.getOperationCode())) {
            snTransCurr.setNextOperationStepOrder(0L);
            snTransCurr.setNextOperationStepOrderSub(0L);
        } else {
            snTransCurr.setNextOperationStepOrder(nextOp.getStepOrder());
            snTransCurr.setNextOperationStepOrderSub(nextOp.getStepOrderSub());
        }
        if (Objects.equals(true, aRequest.getAccepted())) {
            snTransCurr.setAccepted("T");
        } else {
            snTransCurr.setAccepted("F");
        }
        if ("0".equals(aRequest.getDefectCode()) || isNullorEmpty(aRequest.getDefectCode())) {
            snTransCurr.setPassFail("P");
        } else {
            snTransCurr.setPassFail("F");
        }
        snTransCurr.setLineQty(aRequest.getNcQtyNc());
        snTransCurr.setNcsn(aRequest.getNcsn() == null ? 0: aRequest.getNcsn());
        snTransCurr.setNcLetter(aRequest.getNcLetter());
        //mwi 4/27/2016 #32380 - if we set the Ncsn to 0, we need to clear the Ncnumber as well
        if (snTransCurr.getNcsn() == 0){
            snTransCurr.setNcnumber("");
        }else{
            snTransCurr.setNcnumber(aRequest.getNcnumber());
        }
        snTransCurr.setDateCode(aRequest.getDateCode());
        snTransCurr.setLotCode(aRequest.getLotCode());
        snTransCurr.setHeatCode(aRequest.getHeatCode());
        snTransCurr.setStepOrder(aRequest.getStepOrder() == null ? 0 : aRequest.getStepOrder());
        snTransCurr.setStepOrderSub(aRequest.getStepOrderSub() == null ? 0 : aRequest.getStepOrderSub());

        if (!"".equals(serialNum)) {
            Boolean rework = serialReworkOrScrapDAO.getSerialIsRework(aRequest.getOperationCode(), aRequest.getBusinessUnit(), 
                    aRequest.getPartNumber(), serialNum, aRequest.getStepOrder(), aRequest.getStepOrderSub(), isFromInterface);
            snTransCurr.setReworkStep(rework ? "T" : "F");
            aRequest.setReinspect(rework); 
        } else { //Non serialized, use the user's retest/reinspect checkbox setting.
            snTransCurr.setReworkStep(aRequest.getReinspect() != null ? "T" : "F");
            aRequest.setReinspect(aRequest.getReinspect());             
        }
        if (aRequest.getOpControlInspection() != null && !"".equals(aRequest.getOpControlInspection())) {
            snTransCurr.setOpControlInspection(aRequest.getOpControlInspection());
        }
//        long mtsn = memoService.saveMemo("SN", aRequest.getBusinessUnit(), aRequest.getResultsMemo(), 0L);
        long mtsn = memosDAO.updateMemo("SN", aRequest.getResultsMemo(), aRequest.getBusinessUnit(), 0L);
        aRequest.setTransHistMtsn(mtsn);
        try {
            //Save snTransCurr, snTransCurrAudit and snTransHist
            responseDTO = this.saveSnTransCurrWithBatch(snTransCurr, aRequest, null );
        } catch (Throwable e) {
            e.printStackTrace();
            Exception exception = new Exception(e);
            throw exception;
        }
        //ANP 8/14/2018: Commented below lines because we save snTransHist in saveSnTransCurrWithBatch() function.
        //currentSnsn = responseDTO.getSnTransCurrSn();
        //responseDTO.setSnTransHistSn(saveTransHist(currentSnsn, snTransCurr, aRequest));
        
        responseDTO.setIsSuccess(true);
        return responseDTO;
    }
    
    private OperationStepDTO getNextOperation(SnProcRequestDTO aRequest, String overrideWorkOrder) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        List<OperationStepDTO> operationSteps = null;
        OperationStepDTO woOperationStep = null;
        OperationStepDTO result = new OperationStepDTO();
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(aRequest.getBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aRequest.getBusinessUnit());
        List<String> businessUnits = new ArrayList();
        businessUnits.add(aRequest.getBusinessUnit());
        businessUnits.add(gBusinessUnit.getParentBu());
        
//        nextOpStepOrder = 0L;
//        nextOpStepOrderSub = 0L;
        Boolean checkOperation = !isNull(aRequest.getDefectCode()) && (!"0".equals(aRequest.getDefectCode()));
        operationSteps = this.getNextOperations(aRequest, overrideWorkOrder);
        OperationStepDTO currentOperation = operationSteps.stream().filter(operation -> Objects.equals(aRequest.getOperationCode(), operation.getOperationCode()) &&
                (isNull(aRequest.getStepOrder()) || Objects.equals(aRequest.getStepOrder(), operation.getStepOrder())) &&
                (isNull(aRequest.getStepOrderSub()) || Objects.equals(aRequest.getStepOrderSub(), operation.getStepOrderSub()))).findFirst().orElse(null);
        if (!checkOperation && !isNull(currentOperation)) {
            return operationSteps.stream().filter(operationStep -> Arrays.asList("S", "W").contains(operationStep.getOperationStatus())).
                    findFirst().orElse(new OperationStepDTO());
        } else if ("T".equals(snSetup.getUpdtNxtRtedOpcd())) {
            if (Objects.equals(snSetup.getDfltStockOpCode(), aRequest.getOperationCode())) {
                result.setOperationCode("IN STOCK");
            } else {

                if (operationSteps.isEmpty()) {
                    result.setOperationCode("NOWO FOUND");
                } else {
                    woOperationStep = operationSteps.get(0);
                    if (isNullorEmpty(woOperationStep.getOperationCode())) {
                        result.setOperationCode(EnumTypes.SERIAL_ASSIGNMENT_OPERATIONS.NOOP_FOUND.getValue());
                    }
                }
            }
            
            if (result.getOperationCode() == null && (operationSteps != null) && (woOperationStep != null)) {

        
                // Look for condition where the last operation was Assign, but Assign is not
                // the first sn_routing record.  This will happen where the administrator
                // has not explicitly put the "assign" code at the beginning of the routing
                // sequence.  In this case we want to just use the first
                // routing record in the sequence without advancing.                
                Boolean useFirstRecord = 
                        ((Objects.equals(aRequest.getOperationCode(), snSetup.getDfltLabelOpCode()) &&
                        !Objects.equals(woOperationStep.getOperationCode(), snSetup.getDfltLabelOpCode())) ||
                        (Objects.equals(aRequest.getOperationCode(), snSetup.getDfltReAsgnOpcde()) &&
                        !Objects.equals(woOperationStep.getOperationCode(), snSetup.getDfltReAsgnOpcde())));
                
                if (useFirstRecord) {
                    result = woOperationStep;
//                    result.setStepSn(woOperationStep.getStepSn());
//                    result.setOperationCode(woOperationStep.getOperationCode());
//                    result.setStepOrder(woOperationStep.getStepOrder());
//                    result.setStepOrderSub(woOperationStep.getStepOrderSub());
                } else {
                    Boolean getNext = false;
                    result.setOperationCode(EnumTypes.SERIAL_ASSIGNMENT_OPERATIONS.NOOP_FOUND.getValue());
                    search: 
                        for (OperationStepDTO nextOperationStep : operationSteps) {
                            if (getNext) {
                                result = nextOperationStep;
//                                result = nextOperationStep.getOperationCode();
//                                nextOpStepOrder = nextOperationStep.getStepOrder();
//                                nextOpStepOrderSub = nextOperationStep.getStepOrderSub();
                                break search;                                
                            } else {
                                // Advance through the routing operation looking for the current operation
                                getNext = Objects.equals(aRequest.getOperationCode(), nextOperationStep.getOperationCode()) &&
                                        (isNull(aRequest.getStepOrder()) || Objects.equals(aRequest.getStepOrder(), nextOperationStep.getStepOrder())) &&
                                        (isNull(aRequest.getStepOrderSub()) || Objects.equals(aRequest.getStepOrderSub(), nextOperationStep.getStepOrderSub()));

                                // We've found the last operation. If the "check pass fail"
                                // is on for the last operation and the last operation failed then return
                                // the last operation as the next one: keep the part at this operation.
                                if (getNext && checkOperation) {
                                    GOperation operation = operationDAO.getOperation(
                                            nextOperationStep.getOperationCode(), 
                                            businessUnits);
                                    
                                    if ("T".equals(operation.getPassFail())) {
                                        result = nextOperationStep;
//                                        result = aRequest.getOperationCode();
//                                        nextOpStepOrder = aRequest.getStepOrder();
//                                        nextOpStepOrderSub = aRequest.getStepOrderSub();
                                        break search;
                                    }
                                }                                    
                            }
                        }
                }
            }
        }
        
        return result;
    }
    
    private String validateSNPNAssign(SnProcRequestDTO aRequest, String serialNum) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest,SnProcRequestDTO.class));
        }
        String result = "";
        Boolean gSerialAssignExists = this.gSerialAssignExists(serialNum, 
                aRequest.getPartNumber(), aRequest.getBusinessUnit(), snSetup.getSnUniqueOrSnPn());
        
        if (!gSerialAssignExists && Objects.equals(aRequest.getOperationCode(), snSetup.getDfltReAsgnOpcde())) {
            result = " Warning: Serial Number : " + serialNum
                    + " Part Number :" + aRequest.getPartNumber() 
                    +  " Not found in G_SERIAL_ASSIGN, Cannot Reassign it.";
        } 
        if (gSerialAssignExists && Objects.equals(aRequest.getOperationCode(), snSetup.getDfltLabelOpCode())) {
            result = " Warning: Serial Number : " + serialNum 
                    + " Part Number :" + aRequest.getPartNumber() 
                    +  " is found in G_SERIAL_ASSIGN, Cannot Assign it.";
        }
        
        if (result.isEmpty() && "T".equals(snSetup.getSnGtrThanWoQty())) {
            Boolean isPhantomPart = itemDAO.isPhantomPart(aRequest.getPartNumber(), aRequest.getBusinessUnit());
        
            if (isPhantomPart && this.assignQtyExceedOrderQty(aRequest, snSetup.getDfltUnAsgnOpcde())) {
                result = "Warning: You cannot assign more Serial Numbers than the Work Order has Ordered. " +
                        " Serial Number: " + serialNum + 
                        ", Part Number: " + aRequest.getPartNumber() +
                        ", Work Order: " + aRequest.getWorkOrder();                
            }
        }
        
        return result;
    }
    
    private void insertOutBoundSnDisp(SnProcRequestDTO aRequest, String serialnum, long gHostTransPk) throws SQLException, Exception {
        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit());
        GHostTransDisp gHostTransDisp = new GHostTransDisp();
        logger.log(Level.DEBUG, "set gHostTransDisp data");
        gHostTransDisp.setTranstat("R");
        gHostTransDisp.setModuleCode("SN");
        gHostTransDisp.setQaOrderNumber(aRequest.getWorkOrder());
        gHostTransDisp.setBusinessUnit(aRequest.getBusinessUnit());
        gHostTransDisp.setSerialNum(serialnum);
        if(aRequest.getDefectCode() != null && !aRequest.getDefectCode().equals("0")) {
            if (aRequest.getNcsn() != null && aRequest.getNcsn() > 0) {
                gHostTransDisp.setDisposition("N");
            } else {
                gHostTransDisp.setDisposition("R");
            }
        } else {
            gHostTransDisp.setDisposition("A");
        }
        gHostTransDisp.setQuantity(new BigDecimal(1L));
        gHostTransDisp.setdateModified(dateUtils.getCurrentUTCDate());
        gHostTransDisp.setgHostTransPk(gHostTransPk);
        if (gWorkOrders != null && EnumTypes.MRP_TYPE.TIPQA.getValue().equals(gWorkOrders.getHostMrpType())) {
            interfaceDAO.convertTimeZoneForGHostTransDisp(gHostTransDisp);
        }
        logger.log(Level.DEBUG, "save gHostTransDisp data");
        inspectionDAO.saveGHostTransDisp(gHostTransDisp);
    }
    
    public static String objToString(Object obj, Class objClass) {
        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append(objClass.getCanonicalName());
        strBuilder.append(" STARTS \n");   
        if (isNull(obj)){ //Handles is a null object is passed to function.
            return " null object " + objClass.getCanonicalName() + " \n ENDS"; 
        }
        
        Object fieldValueObject;
        List<Field> allFields = getAllFields(new ArrayList(), obj.getClass());
        for (Field field : allFields){
            try {
                field.setAccessible(true);
                strBuilder.append(field.getName());
                strBuilder.append(" : ");
                fieldValueObject = field.get(obj);
                if (fieldValueObject != null) {
                   strBuilder.append(fieldValueObject.toString());
                } else {
                    strBuilder.append("null");
                }
                field.setAccessible(false);
                strBuilder.append("\n");  
            } catch (IllegalArgumentException | IllegalAccessException e) {
                e.printStackTrace();
            //do nothing since this method is only for logging
            }
        }
        for(Field f:allFields) {
            f.setAccessible(false);
        }
        strBuilder.append(objClass.getCanonicalName());
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();   
    }
    
    private static List<Field> getAllFields(List<Field> fields, Class<?> type) {
        fields.addAll(Arrays.asList(type.getDeclaredFields()));
 
        if (type.getSuperclass() != null) {
            fields = getAllFields(fields, type.getSuperclass());
        }
        return fields;
    }

    public List<GHostSerialAssignments> getGHostSerialAssignList(String businessUnit, String hostOrganization, String opType) {
        List<String> hostOrganizationList = new ArrayList<>();
        if(hostOrganization != null) {
            hostOrganizationList = Arrays.asList(hostOrganization.split(";"));
        }

        StringBuilder sql = new StringBuilder();
        sql.append("SELECT * \n");
        sql.append("FROM G_HOST_SERIAL_ASSIGNMENTS \n");
        sql.append("WHERE BUSINESS_UNIT = :businessUnit  \n");
        sql.append("AND TRANSTAT = 'R'  \n");
        sql.append("AND TRANS_TYPE = 'A' \n");
        sql.append("AND LAST_OPERATION = :opType  \n");
        sql.append("AND HOST_ORGANIZATION in :hostOrganization \n");
        sql.append("ORDER BY WORK_ORDER, G_HOST_SERIAL_ASSIGNMENTS_PK \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), GHostSerialAssignments.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("hostOrganization", hostOrganizationList);
        query.setParameter("opType", opType);
        List<GHostSerialAssignments> response = query.list();
        for(GHostSerialAssignments status: response) {
            session.detach(status);
        }
        return response;
    }

    public Boolean saveOrUpdateGHostSerialAssignments(GHostSerialAssignments gHostSerialAssignments){
        Transaction tx = null;
        if(gHostSerialAssignments.getTransId() == 0){
            ZNextId zNextId = getNext("G_HOST_SERIAL_ASSIGNMENTS", gHostSerialAssignments.getBusinessUnit(), "TRANS_ID");
            gHostSerialAssignments.setTransId(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gHostSerialAssignments);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public void prepareAndCreateGHostSerialAssignment(GSerialAssign serialAssign, String hostOrganization,
                                                      String prevWorkOrder) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            prepareAndCreateGHostSerialAssignment(session, serialAssign, hostOrganization, prevWorkOrder);
            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            logger.error( "Error saving G Host Serial Assingment Record", e );
            session.close();
            throw e;
        } finally {
            session.close();
        }
    }


        public void prepareAndCreateGHostSerialAssignment(Session session, GSerialAssign serialAssign, String hostOrganization,
                String prevWorkOrder) throws Exception {
        GHostSerialAssignments hostSerialAssign = new GHostSerialAssignments();
        BeanUtils.copyProperties(serialAssign, hostSerialAssign, PropertyHelper.getNullPropertyNames(serialAssign));
        hostSerialAssign.setPrevWorkOrder(prevWorkOrder);
        hostSerialAssign.setHostOrganization(hostOrganization);
        hostSerialAssign.setTranstat("R");
        hostSerialAssign.setTransType("A");
        saveGHostSerialAssignment(hostSerialAssign, session);
    }


    public List<SnTransHist> getSNTransHistRecordsForNC ( String workOrder, String operation, Long stepOrder, Long stepOrderSub, String businessUnit, Long ncsn ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "operation", operation));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));

        List<SnTransHist> snTransHistList = queryList(SnTransHist.class, conditions, orders, session);
        return snTransHistList;
    }

    public List<SnTransCurr> getSNTransCurrRecordsForNC ( String workOrder, String businessUnit, Long ncsn ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));

        List<SnTransCurr> snTransCurrList = queryList(SnTransCurr.class, conditions, orders, session);
        return snTransCurrList;
    }

    public SnTransHist updateSnTransHist ( SnTransHist snTransHist, Session session, String user ) throws Exception {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        ZNextId zNextId = null;
        snTransHist.setRevision( snTransHist.getRevision() + 1L );
        snTransHist.setWhoModified( user );

        if ( snTransHist.getSnsn() == 0 ) {
            zNextId = getNext( "SN_TRANS_HIST", snTransHist.getBusinessUnit(), "SNSN" );
            snTransHist.setSnsn( zNextId.getNextId() );
            snTransHist.setRevision( 1 );
        }

        session.saveOrUpdate( snTransHist );
        session.flush();

        SnTransHist savedHist = getSnTransHistRecord( snTransHist.getSnsn(), snTransHist.getBusinessUnit(), session);

        SnTransHistAudit snTransHistAudit = new SnTransHistAudit();
        PropertyHelper.copyProperties( savedHist, snTransHistAudit );
        session.save( snTransHistAudit );
        session.flush();
        return savedHist;
    }

    public List<SnTransSpecInstRel> getSnTransSpecInstRelForSnTransHist(SnTransHist snTransHistToUpdate) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snTransHistToUpdate.getSnsn()));
        conditions.add(new QueryCondition(ConditionType.EQ, "snrev", snTransHistToUpdate.getRevision()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", snTransHistToUpdate.getBusinessUnit()));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "snsn"));

        List<SnTransSpecInstRel> snTransSpecInstRelList = queryList(SnTransSpecInstRel.class, conditions, orders, session);
        return snTransSpecInstRelList;
    }

    public void updateSnTransSpecInstRelRevisions(List<SnTransSpecInstRel> snTransSpecInstRelList, Long revision, Session session ) throws Exception {
        if(snTransSpecInstRelList != null && !snTransSpecInstRelList.isEmpty()) {
            if (session == null) {
                session = sessionFactory.getCurrentSession();
            }
            for (SnTransSpecInstRel snTransSpecInstRel : snTransSpecInstRelList) {
                snTransSpecInstRel.setSnrev(revision);
                session.saveOrUpdate(snTransSpecInstRel);

            }
            session.flush();
        }

    }
    public List<SnTransHist> getSnTransHistList (List<Long> snSnList, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "snsn", snSnList));

        List<SnTransHist> snTranHistList = queryList(SnTransHist.class, conditions, session);
        return snTranHistList;
    }

    public List<SnTransCurr> getSnTransCurrList (List<Long> snSnList, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "snsn", snSnList));

        List<SnTransCurr> snTranCurrList = queryList(SnTransCurr.class, conditions, session);
        return snTranCurrList;
    }
}
