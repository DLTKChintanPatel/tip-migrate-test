/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationDTO;
import com.tiptech.tipqadatamodel.dto.SFETraceableItemDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.dto.ShopRecordToolsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnTransForToolsDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository( value = "ShopFloorDAO" )
@Transactional
public class ShopFloorDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( ShopFloorDAO.class );

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private ProjectAccess projectAccess;

    public List<SFEWorkOrderDTO> getWorkOrderList ( String loginId, List<String> businessUnitList, String customer, QueryOptionsDTO qOptions ) {
        List<SFEWorkOrderDTO> response = new ArrayList<>();

        String busUnit = businessUnitList.get( 0 );
        String projectsql = projectAccess.createProjectSQL( "G_WORK_ORDERS.PROJECT", loginId, busUnit );

        StringBuilder sb = new StringBuilder( 4092 );
        sb.append( "SELECT G_WORK_ORDERS.WORK_ORDER, \n" );
        sb.append( "G_WORK_ORDERS.PART_NUMBER, \n" );
        sb.append( "G_WORK_ORDERS.PART_REVISION, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_STATUS, \n" );
        sb.append( "SFE_PRIORITY.PRIORITY, \n" );
        sb.append( "G_WORK_ORDERS.SN_PATTERN, \n" );
        sb.append( "G_WORK_ORDERS.ADDDATE, \n" );
        sb.append( "G_WORK_ORDERS.JOBDATE, \n" );
        sb.append( "G_WORK_ORDERS.PROJECT, \n" );
        sb.append( "G_WORK_ORDERS.CONTRACT, \n" );
        sb.append( "G_WORK_ORDERS.ORDER_QTY, \n" );
        sb.append( "G_WORK_ORDERS.SCH_COMPLETE_DATE, \n" );
        sb.append( "G_WORK_ORDERS.PLANNER, \n" );
        sb.append( "G_WORK_ORDERS.SUBJOB_NUM, \n" );
        sb.append( "G_WORK_ORDERS.CUSTOMER_ID, \n" );
        sb.append( "G_WORK_ORDERS.WO_OFFSET, \n" );
        sb.append( "G_WORK_ORDERS.PART_STD_COST, \n" );
        sb.append( "G_WORK_ORDERS.ACTUAL_COST, \n" );
        sb.append( "G_WORK_ORDERS.TOTAL_INCURRED_COST, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_TYPE, \n" );
        sb.append( "G_WORK_ORDERS.ACCT_CLASS_CODE, \n" );
        sb.append( "G_WORK_ORDERS.CONFIG_EFF_DATE, \n" );
        sb.append( "G_WORK_ORDERS.BOM_CONFIG_ID, \n" );
        sb.append( "G_WORK_ORDERS.PRODUCT_GROUP, \n" );
        sb.append( "G_WORK_ORDERS.PRODUCT_SUBGROUP, \n" );
        sb.append( "G_WORK_ORDERS.FRACAS_IDENTIFIER, \n" );
        sb.append( "G_WORK_ORDERS.WORK_SUPERVISOR, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_NUMBER_USED, \n" );
        sb.append( "G_WORK_ORDERS.WO_ROUTING_TEMPLATE, \n" );
        sb.append( "G_WORK_ORDERS.WO_ROUTING_TEMPLATE_REV, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_REV, \n" );
        sb.append( "G_WORK_ORDERS.WHO_MODIFIED_ROUTING, \n" );
        sb.append( "G_WORK_ORDERS.DATE_MODIFIED_ROUTING, \n" );
        sb.append( "G_WORK_ORDERS.ROUTING_FROM_HOST, \n" );
        sb.append( "G_WORK_ORDERS.MRP_ROUTE_REV, \n" );
        sb.append( "G_WORK_ORDERS.REPAIR_NUMBER, \n" );
        sb.append( "G_WORK_ORDERS.HOST_ORGANIZATION, \n" );
        sb.append( "G_WORK_ORDERS.BUSINESS_UNIT, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_TYPE, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_RELEASED, \n" );
        sb.append( "G_ITEM_MASTER.PART_IS_ON_HOLD, \n" );
        sb.append( "G_ITEM_MASTER.PART_DESC, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_NOTE_MTSN, \n" );
        sb.append( "G_WORK_ORDERS.R_STATUS \n" );
        sb.append( "FROM G_WORK_ORDERS \n" );
        sb.append( "LEFT JOIN SFE_PRIORITY ON SFE_PRIORITY.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND SFE_PRIORITY.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n" );
        sb.append( "LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = G_WORK_ORDERS.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n" );
        for ( String join : qOptions.getJoins() ) {
            sb.append( join );
            sb.append( "\n" );
        }
        // WR-I-35480-0034.11 - Need both A & I records 
        sb.append( "WHERE G_WORK_ORDERS.BUSINESS_UNIT in (:buList) \n" );        
//        sb.append( "WHERE G_WORK_ORDERS.R_STATUS = 'A' \n" );
//        sb.append( "AND G_WORK_ORDERS.BUSINESS_UNIT in (:buList) \n" );
        if ( StringUtils.isNotEmpty( customer ) ) {
            sb.append( "AND G_WORK_ORDERS.CUSTOMER_ID = :customerId \n" );
        }
        if ( StringUtils.isNotEmpty( projectsql ) ) {
            sb.append( projectsql );
            sb.append( " \n" );
        }
        for ( String crit : qOptions.getCriteria() ) {
            sb.append( crit );
            sb.append( "\n" );
        }
        sb.append( "ORDER BY G_WORK_ORDERS.WORK_ORDER \n" );

        logger.debug( sb.toString() );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "buList", businessUnitList );
        if ( StringUtils.isNotEmpty( customer ) ) {
            query.setParameter( "customerId", customer );
        }
        if ( StringUtils.isNotEmpty( projectsql ) ) {
            query.setParameter( "loginId", loginId );
            query.setParameter( "businessUnit", busUnit );
        }
        Map<String, List> vars = qOptions.getLists();
        for ( String key : vars.keySet() ) {
            query.setParameterList( key, vars.get( key ) );
        }
        Map<String, Date> dates = qOptions.getDates();
        for ( String key : dates.keySet() ) {
            query.setParameter( key, dates.get( key ) );
        }

        List<Object[]> qlist = query.list();

        for ( Object item[] : qlist ) {
            SFEWorkOrderDTO dto = new SFEWorkOrderDTO();
            dto.setWorkOrder( (String) item[0] );
            dto.setPartNumber( (String) item[1] );
            dto.setPartRevision( (String) item[2] );
            dto.setWorkOrderStatus( (String) item[3] );
            dto.setPriority( (String) item[4] );
            dto.setSnPattern( (String) item[5] );
            dto.setAdddate( (Date) item[6] );
            dto.setJobdate( (Date) item[7] );
            dto.setProject( (String) item[8] );
            dto.setContract( (String) item[9] );
            dto.setOrderQty( (BigDecimal) item[10] );
            dto.setSchCompleteDate( (Date) item[11] );
            dto.setPlanner( (String) item[12] );
            dto.setSubjobNum( (String) item[13] );
            dto.setCustomerId( (String) item[14] );
            dto.setWoOffset( (BigDecimal) item[15] );
            dto.setPartStdCost( (BigDecimal) item[16] );
            dto.setActualCost( (BigDecimal) item[17] );
            dto.setTotalIncurredCost( (BigDecimal) item[18] );
            dto.setWorkOrderType( (String) item[19] );
            dto.setAcctClassCode( (String) item[20] );
            dto.setConfigEffDate( (Date) item[21] ); //
            dto.setBomConfigId( (String) item[22] );
            dto.setProductGroup( (String) item[23] );
            dto.setProductSubgroup( (String) item[24] );
            dto.setFracasIdentifier( (String) item[25] );
            dto.setWorkSupervisor( (String) item[26] );
            dto.setTemplateRouterCodeUsed( (String) item[27] );
            if ( item[28] != null ) {
                dto.setTemplateRouteRevUsed( ( (BigDecimal) item[28] ).longValue() );
            }
            if ( item[29] != null ) {
                dto.setTemplateRouteNumberUsed( ( (BigDecimal) item[29] ).longValue() );
            }
            dto.setWoRoutingTemplate( (String) item[30] );
            if ( item[31] != null ) {
                dto.setWoRoutingTemplateRev( ( (BigDecimal) item[31] ).longValue() );
            }
            if ( item[32] != null ) {
                dto.setRouteRev( ( (BigDecimal) item[32] ).longValue() );
            }
            dto.setWhoModifiedRouting( (String) item[33] );
            dto.setDateModifiedRouting( (Date) item[34] );
            dto.setRoutingFromHost( (String) item[35] );
            dto.setMrpRouteRev( (String) item[36] );
            dto.setRepairNumber( (String) item[37] );
            dto.setHostOrganization( (String) item[38] );
            dto.setBusinessUnit( (String) item[39] );
            dto.setRouteType( (String) item[40] );
            dto.setRouteReleased( (String) item[41] );
            dto.setPartIsOnHold( (String) item[42] );
            dto.setPartDesc( (String) item[43] );
            if ( item[44] != null ) {
                dto.setWorkOrderNoteMtsn( ( (BigDecimal) item[44] ).longValue() );
            }
            dto.setRStatus( (String) item[45] );
            
            response.add( dto );
        }
        return response;
    }

    public List<SFETraceableItemDTO> getTraceableItemList ( String loginId, List<String> businessUnitList, String customer, QueryOptionsDTO qOptions ) {
        List<SFETraceableItemDTO> response = new ArrayList<>();

        String busUnit = businessUnitList.get( 0 );
        String projectsql = projectAccess.createProjectSQL( "G_WORK_ORDERS.PROJECT", loginId, busUnit );

        StringBuilder sb = new StringBuilder( 4092 );
        sb.append( "SELECT SN_TRANS_CURR.WORK_ORDER, \n" );
        sb.append( "SFE_PRIORITY.PRIORITY, \n" );
        sb.append( "SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE, \n" );
        sb.append( "G_WORK_ORDERS.SCH_COMPLETE_DATE, \n" );
        sb.append( "SN_TRANS_CURR.SERIALNUM, \n" );
        sb.append( "SN_TRANS_CURR.OPERATOR, \n" );
        sb.append( "SN_TRANS_CURR.OPDATETIME, \n" );
        sb.append( "SN_TRANS_CURR.PART_NUMBER, \n" );
        sb.append( "SN_TRANS_CURR.PART_REVISION, \n" );
        sb.append( "SN_TRANS_CURR.LAST_OPERATION, \n" );
        sb.append( "SN_TRANS_CURR.STEP_ORDER, \n" );
        sb.append( "SN_TRANS_CURR.STEP_ORDER_SUB, \n" );
        sb.append( "SN_TRANS_CURR.NEXT_OPERATION, \n" );
        sb.append( "SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER, \n" );
        sb.append( "SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB, \n" );
        sb.append( "SN_TRANS_CURR.WORK_CENTER, \n" );
        sb.append( "SN_TRANS_CURR.FACTORY_CODE, \n" );
        sb.append( "SN_TRANS_CURR.LOCATE_CODE, \n" );
        sb.append( "SN_TRANS_CURR.PASS_FAIL, \n" );
        sb.append( "SN_TRANS_CURR.NCSN, \n" );
        sb.append( "SN_TRANS_CURR.REVISION, \n" );
        sb.append( "SN_TRANS_CURR.WHO_MODIFIED, \n" );
        sb.append( "SN_TRANS_CURR.DATE_MODIFIED, \n" );
        sb.append( "SN_TRANS_CURR.STORED_UID, \n" );
        sb.append( "SN_TRANS_CURR.CONCATENATED_UID, \n" );
        sb.append( "G_ITEM_MASTER.ITEM_TYPE, \n" );
        sb.append( "G_WORK_ORDERS.PROJECT, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED,  \n" );
        sb.append( "G_WORK_ORDERS.PLANNER, \n" );
        sb.append( "G_WORK_ORDERS.JOBDATE, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_STATUS, \n" );
        sb.append( "SN_TRANS_CURR.LINE_QTY, \n" );
        sb.append( "SN_TRANS_CURR.HEAT_CODE, \n" );
        sb.append( "SN_TRANS_CURR.DATE_CODE, \n" );
        sb.append( "SN_TRANS_CURR.LOT_CODE, \n" );
        sb.append( "SN_TRANS_CURR.TRACE_CODE, \n" );
        sb.append( "G_ITEM_MASTER.PART_IS_ON_HOLD, \n" );
        sb.append( "G_ITEM_MASTER.PART_DESC, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_NOTE_MTSN, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTING_SEQ_ID_USED, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_REV \n" );
        sb.append( "FROM SN_TRANS_CURR \n" );
        sb.append( "INNER JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT IN (:buList) \n" );
        sb.append( "LEFT JOIN SFE_PRIORITY ON SFE_PRIORITY.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND SFE_PRIORITY.BUSINESS_UNIT = SN_TRANS_CURR.BUSINESS_UNIT \n" );
        sb.append( "LEFT JOIN SFE_WORK_ORDER_PRIORITY ON SFE_WORK_ORDER_PRIORITY.PRIORITY = SFE_PRIORITY.PRIORITY AND SFE_WORK_ORDER_PRIORITY.BUSINESS_UNIT = SFE_PRIORITY.BUSINESS_UNIT \n" );
        sb.append( "LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = SN_TRANS_CURR.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n" );
        for ( String join : qOptions.getJoins() ) {
            sb.append( join );
            sb.append( "\n" );
        }
        sb.append( "WHERE G_WORK_ORDERS.R_STATUS = 'A' \n" );
        sb.append( "AND SN_TRANS_CURR.BUSINESS_UNIT in (:buList) \n" );
        if ( StringUtils.isNotEmpty( customer ) ) {
            sb.append( "AND G_WORK_ORDERS.CUSTOMER_ID = :customerId \n" );
        }
        if ( StringUtils.isNotEmpty( projectsql ) ) {
            sb.append( projectsql );
            sb.append( " \n" );
        }
        for ( String crit : qOptions.getCriteria() ) {
            sb.append( crit );
            sb.append( "\n" );
        }

        sb.append( "ORDER BY SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE DESC, G_WORK_ORDERS.SCH_COMPLETE_DATE ASC, G_WORK_ORDERS.WORK_ORDER ASC \n" );

        logger.debug( sb.toString() );
        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "buList", businessUnitList );
        if ( StringUtils.isNotEmpty( customer ) ) {
            query.setParameter( "customerId", customer );
        }
        if ( StringUtils.isNotEmpty( projectsql ) ) {
            query.setParameter( "loginId", loginId );
            query.setParameter( "businessUnit", busUnit );
        }
        Map<String, List> vars = qOptions.getLists();
        for ( String key : vars.keySet() ) {
            query.setParameterList( key, vars.get( key ) );
        }
        Map<String, Date> dates = qOptions.getDates();
        for ( String key : dates.keySet() ) {
            query.setParameter( key, dates.get( key ) );
        }

        List<Object[]> qlist = query.list();

        for ( Object item[] : qlist ) {
            SFETraceableItemDTO dto = new SFETraceableItemDTO();

            dto.setWorkOrder( (String) item[0] );
            dto.setPriority( (String) item[1] );
            if ( item[2] != null ) {
                dto.setPrioritySequence( ( (BigDecimal) item[2] ).longValue() );
            }
            dto.setSchCompleteDate( (Date) item[3] );
            dto.setSerialnum( (String) item[4] );
            dto.setOperator( (String) item[5] );
            dto.setOpdatetime( (Date) item[6] );
            dto.setPartNumber( (String) item[7] );
            dto.setPartRevision( (String) item[8] );
            dto.setLastOperation( (String) item[9] );
            if ( item[10] != null ) {
                dto.setStepOrder( ( (BigDecimal) item[10] ).longValue() );
            }
            if ( item[11] != null ) {
                dto.setStepOrderSub( ( (BigDecimal) item[11] ).longValue() );
            }
            dto.setNextOperation( (String) item[12] );
            if ( item[13] != null ) {
                dto.setNextOperationStepOrder( ( (BigDecimal) item[13] ).longValue() );
            }
            if ( item[14] != null ) {
                dto.setNextOperationStepOrderSub( ( (BigDecimal) item[14] ).longValue() );
            }
            dto.setWorkCenter( (String) item[15] );
            dto.setFactoryCode( (String) item[16] );
            dto.setLocateCode( (String) item[17] );
            dto.setPassFail( (String) item[18] );
            if ( item[19] != null ) {
                dto.setNcsn( ( (BigDecimal) item[19] ).longValue() );
            }
            if ( item[20] != null ) {
                dto.setRevision( ( (BigDecimal) item[20] ).longValue() );
            }
            dto.setWhoModified( (String) item[21] );
            dto.setDateModified( (Date) item[22] );
            dto.setStoredUid( (String) item[23] );
            dto.setConcatenatedUid( (String) item[24] );
            dto.setItemType( (String) item[25] );
            dto.setProject( (String) item[26] );
            dto.setTemplateRouterCodeUsed( (String) item[27] );
            if ( item[28] != null ) {
                dto.setTemplateRouteRevUsed( ( (BigDecimal) item[28] ).longValue() );
            }
            dto.setPlanner( (String) item[29] );
            dto.setJobdate( (Date) item[30] );
            dto.setWorkOrderStatus( (String) item[31] );
            if ( item[32] != null ) {
                dto.setLineQty( ( (BigDecimal) item[32] ).longValue() );
            }
            dto.setHeatCode( (String) item[33] );
            dto.setDateCode( (String) item[34] );
            dto.setLotCode( (String) item[35] );
            dto.setTraceCode( (String) item[36] );
            dto.setPartIsOnHold( (String) item[37] );
            dto.setPartDesc( (String) item[38] );
            if ( item[39] != null ) {
                dto.setWorkOrderNoteMtsn( ( (BigDecimal) item[39] ).longValue() );
            }
            if ( item[40] != null ) {
                dto.setTemplateRoutingSeqIdUsed(( (BigDecimal) item[40] ).longValue() );
            }
            if ( item[41] != null ) {
                dto.setRouteRev(( (BigDecimal) item[41] ).longValue() );
            }

            response.add( dto );
        }

        return response;
    }

    public List<SnSpecInstructions> getSpecificInstructions ( SFEInstructionDataRequestDTO req, List<String> businessUnits ) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( SnSpecInstructions.class );
        cr.add( Restrictions.eq( "operationCode", req.getOperationCode() ) );
        cr.add( Restrictions.disjunction()
                .add( Restrictions.eq( "partNumber", req.getPartNumber() ) )
                .add( Restrictions.eq( "partNumber", "N/A" ) )
        );
        cr.add( Restrictions.disjunction()
                .add( Restrictions.eq( "partRevision", "A" ) )
                .add( Restrictions.eq( "partRevision", "N/A" ) )
        );
        cr.add( Restrictions.disjunction()
                .add( Restrictions.eq( "workOrder", req.getWorkOrder() ) )
                .add( Restrictions.eq( "workOrder", "N/A" ) )
        );
        cr.add( Restrictions.eq( "RStatus", "A" ) );
        cr.add( Restrictions.in( "businessUnit", businessUnits ) );
        cr.add( Restrictions.disjunction()
                .add( Restrictions.eq( "stepOrder", req.getStepOrder() ) )
                .add( Restrictions.eq( "stepOrder", null ) )
                .add( Restrictions.eq( "stepOrder", 0L ) )
        );
        cr.add( Restrictions.disjunction()
                .add( Restrictions.eq( "stepOrderSub", req.getSubStepOrder() ) )
                .add( Restrictions.eq( "stepOrderSub", null ) )
                .add( Restrictions.eq( "stepOrderSub", 0L ) )
        );
        List<SnSpecInstructions> response = cr.list();

        return response;
    }

    public List<SnTransHist> getSnIdentHist ( SFEInstructionDataRequestDTO req ) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( SnTransHist.class );
        cr.add( Restrictions.eq( "partNumber", req.getPartNumber() ) );
        cr.add( Restrictions.eq( "stepOrder", req.getStepOrder() ) );
        cr.add( Restrictions.eq( "stepOrderSub", req.getSubStepOrder() ) );
        cr.add( Restrictions.eq( "workOrder", req.getWorkOrder() ) );
        cr.add( Restrictions.eq( "businessUnit", req.getBusinessUnit() ) );
        cr.add( Restrictions.eq( "RStatus", "A" ) );

        List<SnTransHist> response = cr.list();

        return response;
    }

    public List<SnSpecInstructions> getSpecificInstructionsInstRel ( SnTransHist req, String businessUnit ) {

        List<SnSpecInstructions> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder( 512 );
        sql.append( "SELECT SI.* \n"
                + " FROM SN_TRANS_SPEC_INST_REL SREL \n"
                + " LEFT JOIN SN_SPEC_INSTRUCTIONS SI \n"
                + " ON (    SI.SPEC_INST_SN = SREL.SPEC_INST_SN \n"
                + " AND SI.SPEC_INST_REV = SREL.SPEC_INST_REV \n"
                + " AND SI.BUSINESS_UNIT = SREL.BUSINESS_UNIT) \n"
                + " WHERE SREL.SNSN = :snSn AND SREL.REVISION = :rev AND SREL.BUSINESS_UNIT = :businessUnit \n"
                + " ORDER BY SI.SPEC_INST_ORDER \n" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "snSn", req.getSnsn() );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "rev", req.getRevision() );
        List<Object[]> result = query.list();
        for ( Object[] temp : result ) {
            SnSpecInstructions inst = new SnSpecInstructions();
            inst.setSpecInstSn( ( (Number) temp[0] ).longValue() );
            inst.setSpecInstRev( ( (Number) temp[1] ).longValue() );
            inst.setPartNumber( (String) temp[2] );
            inst.setOperationCode( (String) temp[3] );
            inst.setSpecInstOrder( ( (Number) temp[4] ).longValue() );
            inst.setSpecInstMtsn( ( (Number) temp[5] ).longValue() );
            inst.setAttachmentGrp( ( (Number) temp[6] ).longValue() );
            inst.setDateModified( (Date) temp[7] );
            inst.setWhoModified( (String) temp[8] );
            inst.setRStatus( (String) temp[9] );
            inst.setBusinessUnit( (String) temp[10] );
            inst.setRouteCode( (String) temp[11] );
            inst.setWorkOrder( (String) temp[12] );
            inst.setStepOrder( ( (Number) temp[13] ).longValue() );
            inst.setAttachmentGrpViewable( ( (Number) temp[14] ).longValue() );
            inst.setStepOrderSub( ( (Number) temp[15] ).longValue() );
            inst.setSnSpecInstructionsPk( ( (Number) temp[16] ).longValue() );
            inst.setPartRevision( (String) temp[17] );
            response.add( inst );
        }

        return response;
    }

    public List<SFEWorkOrderDTO> findWorkOrderList ( String bu, String customer, List<String> criteria, List<String> joins, Map<String, Date> dates ) {
        List<SFEWorkOrderDTO> response = new ArrayList<>();

        StringBuilder sb = new StringBuilder( 4092 );
        if ( joins.size() > 0 ) {
            sb.append( "SELECT DISTINCT G_WORK_ORDERS.WORK_ORDER, \n" );
        } else {
            sb.append( "SELECT G_WORK_ORDERS.WORK_ORDER, \n" );
        }
        sb.append( "G_WORK_ORDERS.PART_NUMBER, \n" );
        sb.append( "G_WORK_ORDERS.ADDDATE, \n" );
        sb.append( "G_WORK_ORDERS.SUBJOB_NUM, \n" );
        sb.append( "G_WORK_ORDERS.JOBDATE, \n" );
        sb.append( "G_WORK_ORDERS.PROJECT, \n" );
        sb.append( "G_WORK_ORDERS.ORDER_QTY, \n" );
        sb.append( "G_WORK_ORDERS.PART_REVISION, \n" );
        sb.append( "G_WORK_ORDERS.PLANNER, \n" );
        sb.append( "G_WORK_ORDERS.SCH_COMPLETE_DATE, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED, \n" );
        sb.append( "G_WORK_ORDERS.CUSTOMER_ID, \n" );
        sb.append( "G_WORK_ORDERS.WO_PRIORITY, \n" );
        sb.append( "G_WORK_ORDERS.WO_OFFSET, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_TYPE, \n" );
        sb.append( "G_WORK_ORDERS.BUSINESS_UNIT, \n" );
        sb.append( "G_WORK_ORDERS.WORK_SUPERVISOR, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_TYPE, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_RELEASED, \n" );
        sb.append( "G_WORK_ORDERS.ACCT_CLASS_CODE, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTING_SEQ_ID_USED \n" );
        sb.append( "FROM G_WORK_ORDERS \n" );
        for ( String join : joins ) {
            sb.append( join );
            sb.append( " \n" );
        }
        sb.append( "WHERE G_WORK_ORDERS.R_STATUS = 'A' \n" );
        sb.append( "AND G_WORK_ORDERS.BUSINESS_UNIT = :businessUnit \n" );
        if ( StringUtils.isNotEmpty( customer ) ) {
            sb.append( "AND G_WORK_ORDERS.CUSTOMER_ID = :customerId \n" );
        }
        for ( String line : criteria ) {
            sb.append( "AND " );
            sb.append( line );
            sb.append( " \n" );
        }
        sb.append( "ORDER BY G_WORK_ORDERS.WORK_ORDER \n" );

        logger.debug( sb.toString() );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameter( "businessUnit", bu );
        if ( StringUtils.isNotEmpty( customer ) ) {
            query.setParameter( "customerId", customer );
        }
        for ( String key : dates.keySet() ) {
            query.setParameter( key, dates.get( key ) );
        }

        List<Object[]> qlist = query.list();

        for ( Object item[] : qlist ) {
            SFEWorkOrderDTO dto = new SFEWorkOrderDTO();
            dto.setWorkOrder( (String) item[0] );
            dto.setPartNumber( (String) item[1] );
            dto.setAdddate( (Date) item[2] );
            dto.setSubjobNum( (String) item[3] );
            dto.setJobdate( (Date) item[4] );
            dto.setProject( (String) item[5] );
            dto.setOrderQty( (BigDecimal) item[6] );
            dto.setPartRevision( (String) item[7] );
            dto.setPlanner( (String) item[8] );
            dto.setSchCompleteDate( (Date) item[9] );
            dto.setTemplateRouterCodeUsed( (String) item[10] );
            if ( item[11] != null ) {
                dto.setTemplateRouteRevUsed( ( (BigDecimal) item[11] ).longValue() );
            }
            dto.setCustomerId( (String) item[12] );
            if ( item[13] != null ) {
                dto.setWoPriority( ( (BigDecimal) item[13] ).longValue() );
            }
            dto.setWoOffset( (BigDecimal) item[14] );
            dto.setWorkOrderType( (String) item[15] );
            dto.setBusinessUnit( (String) item[16] );
            dto.setWorkSupervisor( (String) item[17] );
            dto.setRouteType( (String) item[18] );
            dto.setRouteReleased( (String) item[19] );
            dto.setAcctClassCode( (String) item[20] );
            if ( item[21] != null ) {
                dto.setTemplateRoutingSeqIdUsed( ( (BigDecimal) item[21] ).longValue() );
            }

            response.add( dto );
        }

        return response;
    }

    public List<SFEOperationDTO> findOperationList ( List<String> buList, List<String> criteria ) {
        List<SFEOperationDTO> response = new ArrayList<>();

        StringBuilder sb = new StringBuilder( 4092 );

        sb.append( "SELECT G_OPERATION.OPERATION_CODE, \n" );
        sb.append( "G_OPERATION.OPERATION_DESC, \n" );
        sb.append( "G_OPERATION.LAUNCH_EXTERNAL_TYPE, \n" );
        sb.append( "G_OPERATION.REWORK_STEP, \n" );
        sb.append( "G_OPERATION.OP_CONTROL_INSPECTION, \n" );
        sb.append( "G_OPERATION.OP_CONTROL_MANUFACTURING, \n" );
        sb.append( "G_OPERATION.OP_CONTROL_OSP, \n" );
        sb.append( "G_OPERATION.APPLIES_TO_IP, \n" );
        sb.append( "G_OPERATION.APPLIES_TO_ROUTING, \n" );
        sb.append( "G_OPERATION.APPLIES_TO_SPC, \n" );
        sb.append( "G_OPERATION.APPLIES_TO_NC, \n" );
        sb.append( "G_OPERATION.USE_AS_DEVHIST_REC \n" );
        sb.append( "FROM G_OPERATION \n" );
        sb.append( "WHERE G_OPERATION.R_STATUS = 'A' \n" );
        sb.append( "AND G_OPERATION.BUSINESS_UNIT IN (:bulist) \n" );
        for ( String line : criteria ) {
            sb.append( "AND " );
            sb.append( line );
            sb.append( " \n" );
        }
        sb.append( "ORDER BY G_OPERATION.OPERATION_ORDER, G_OPERATION.OPERATION_CODE \n" );

        logger.debug( sb.toString() );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "bulist", buList );

        List<Object[]> qlist = query.list();

        for ( Object item[] : qlist ) {
            SFEOperationDTO dto = new SFEOperationDTO();
            dto.setOperationCode( (String) item[0] );
            dto.setOperationDesc( (String) item[1] );
            dto.setLaunchExternalType( (String) item[2] );
            dto.setReworkStep( (String) item[3] );
            dto.setOpControlInspection( (String) item[4] );
            dto.setOpControlManufacturing( (String) item[5] );
            dto.setOpControlOsp( (String) item[6] );
            dto.setAppliesToIp( (String) item[7] );
            dto.setAppliesToRouting( (String) item[8] );
            dto.setAppliesToSpc( (String) item[9] );
            dto.setAppliesToNc( (String) item[10] );
            dto.setUseAsDevhistRec( (String) item[11] );

            response.add( dto );
        }

        return response;
    }

    public GWorkOrderOperationSteps getOperationSteps ( long mtsn, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( GWorkOrderOperationSteps.class );
        cr.add( Restrictions.eq( "stepSn", mtsn ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        Object temp = cr.uniqueResult();
        GWorkOrderOperationSteps sfeOperationSteps = (GWorkOrderOperationSteps) temp;
        return sfeOperationSteps;
    }

    public void updateOperationStepsStepSN ( Long stepSn, Long stepOrderSn, String businessUnit ) {
        StringBuilder sql = new StringBuilder( 512 );
        sql.append( "UPDATE G_WORK_ORDER_OPERATION_STEPS \n"
                + " SET STEP_ORDER_MTSN = :orderSn \n"
                + " WHERE STEP_SN = :stepSn AND BUSINESS_UNIT = :businessUnit" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "orderSn", stepOrderSn );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "stepSn", stepSn );
        query.executeUpdate();

    }
    
    public List<GWorkOrderOperationSteps> getToolList ( String operationCode,  long stepOrder, long subStepOrder ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( GWorkOrderOperationSteps.class );
        cr.add( Restrictions.eq( "stepOrderSub", subStepOrder ) );
        cr.add( Restrictions.eq( "stepOrder", stepOrder ) );
        cr.add( Restrictions.eq( "operationCode", operationCode ) );
        Object temp = cr.list();
        List<GWorkOrderOperationSteps> shopToolList = (List<GWorkOrderOperationSteps>) temp;
        return shopToolList;
    }
    
    public List<SnTransForToolsDTO> getSnTransforTools ( List<String> buList, ShopRecordToolsRequestDTO req ) {
        List<SnTransForToolsDTO> response = new ArrayList<>();

        StringBuilder sb = new StringBuilder( 4092 );

        sb.append( "SELECT SN_TRANS_HIST.SNSN, \n" );
        sb.append("FROM SN_TRANS_HIST SN_TRANS_HIST \n");
        sb.append("LEFT JOIN G_WORK_ORDERS G_WORK_ORDERS \n");
        sb.append("  ON (SN_TRANS_HIST.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER) \n");  
        sb.append("  AND (G_WORK_ORDERS.BUSINESS_UNIT IN (:bulist)) \n");
        sb.append("WHERE (SN_TRANS_HIST.operation = :operation) \n");
        sb.append("AND (SN_TRANS_HIST.STEP_ORDER = :stepOrder) \n");
        sb.append("AND (SN_TRANS_HIST.STEP_ORDER_SUB = :stepOrderSub) \n");
        sb.append("AND (SN_TRANS_HIST.WORK_ORDER = :workOrder) \n");
        sb.append("AND (SN_TRANS_HIST.BUSINESS_UNIT = :businessUnit) \n");
        sb.append("AND (SN_TRANS_HIST.R_STATUS = 'A') \n");
        
        sb.append("ORDER BY SN_TRANS_HIST.SERIALNUM, \n");
        sb.append("SN_TRANS_HIST.PART_NUMBER, \n");
        sb.append("SN_TRANS_HIST.OPDATETIME ");

        logger.debug( sb.toString() );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "bulist", buList );
        query.setParameter( "stepOrder", req.getStepOrder() );
        query.setParameter( "operation", req.getOperationCode() );
        query.setParameter( "stepOrderSub", req.getStepOrderSub() );
        query.setParameter( "workOrder", req.getWorkOrder() );
        query.setParameter( "businessUnit", req.getBusinessUnit() );

        List<Object[]> qlist = query.list();

        for ( Object item[] : qlist ) {
            SnTransForToolsDTO dto = new SnTransForToolsDTO();
            dto.setSnsn((item[0].toString()));
            response.add(dto);
        }

        return response;
    }

}
