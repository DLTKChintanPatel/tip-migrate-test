/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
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

    public List<SFEWorkOrderDTO> getWorkOrderList ( List<String> businessUnitList, String customer, QueryOptionsDTO qOptions ) {
        List<SFEWorkOrderDTO> response = new ArrayList<>();

        StringBuilder sb = new StringBuilder( 4092 );
        sb.append( "SELECT G_WORK_ORDER.WORK_ORDER, \n" );
        sb.append( "G_WORK_ORDER.PART_NUMBER, \n" );
        sb.append( "G_WORK_ORDER.PART_REVISION, \n" );
        sb.append( "G_WORK_ORDER.WORK_ORDER_STATUS, \n" );
        sb.append( "SFE_PRIORITY.PRIORITY, \n" );
        sb.append( "G_WORK_ORDER.SN_PATTERN, \n" );
        sb.append( "G_WORK_ORDER.ADDDATE, \n" );
        sb.append( "G_WORK_ORDER.JOBDATE, \n" );
        sb.append( "G_WORK_ORDER.PROJECT, \n" );
        sb.append( "G_WORK_ORDER.CONTRACT, \n" );
        sb.append( "G_WORK_ORDER.ORDER_QTY, \n" );
        sb.append( "G_WORK_ORDER.SCH_COMPLETE_DATE, \n" );
        sb.append( "G_WORK_ORDER.PLANNER, \n" );
        sb.append( "G_WORK_ORDER.SUBJOB_NUM, \n" );
        sb.append( "G_WORK_ORDER.CUSTOMER_ID, \n" );
        sb.append( "G_WORK_ORDER.WO_OFFSET, \n" );
        sb.append( "G_WORK_ORDER.PART_STD_COST, \n" );
        sb.append( "G_WORK_ORDER.ACTUAL_COST, \n" );
        sb.append( "G_WORK_ORDER.TOTAL_INCURRED_COST, \n" );
        sb.append( "G_WORK_ORDER.WORK_ORDER_TYPE, \n" );
        sb.append( "G_WORK_ORDER.ACCT_CLASS_CODE, \n" );
        sb.append( "G_WORK_ORDER.CONFIG_EFF_DATE, \n" );
        sb.append( "G_WORK_ORDER.BOM_CONFIG_ID, \n" );
        sb.append( "G_WORK_ORDER.PRODUCT_GROUP, \n" );
        sb.append( "G_WORK_ORDER.PRODUCT_SUBGROUP, \n" );
        sb.append( "G_WORK_ORDER.FRACAS_IDENTIFIER, \n" );
        sb.append( "G_WORK_ORDER.WORK_SUPERVISOR, \n" );
        sb.append( "G_WORK_ORDER.TEMPLATE_ROUTE_CODE_USED, \n" );
        sb.append( "G_WORK_ORDER.TEMPLATE_ROUTE_REV_USED, \n" );
        sb.append( "G_WORK_ORDER.TEMPLATE_ROUTE_NUMBER_USED, \n" );
        sb.append( "G_WORK_ORDER.WO_ROUTING_TEMPLATE, \n" );
        sb.append( "G_WORK_ORDER.WO_ROUTING_TEMPLATE_REV, \n" );
        sb.append( "G_WORK_ORDER.ROUTE_REV, \n" );
        sb.append( "G_WORK_ORDER.WHO_MODIFIED_ROUTING, \n" );
        sb.append( "G_WORK_ORDER.DATE_MODIFIED_ROUTING, \n" );
        sb.append( "G_WORK_ORDER.ROUTING_FROM_HOST, \n" );
        sb.append( "G_WORK_ORDER.MRP_ROUTE_REV, \n" );
        sb.append( "G_WORK_ORDER.REPAIR_NUMBER, \n" );
        sb.append( "G_WORK_ORDER.HOST_ORGANIZATION, \n" );
        sb.append( "G_WORK_ORDER.BUSINESS_UNIT, \n" );
        sb.append( "G_WORK_ORDER.ROUTE_RELEASED \n" );
        sb.append( "FROM G_WORK_ORDER \n" );
        sb.append( "INNER JOIN SFE_PRIORITY ON SFE_PRIORITY.WORK_ORDER = G_WORK_ORDER.WORK_ORDER AND SFE_PRIORITY.BUSINESS_UNIT = G_WORK_ORDER.BUSINESS_UNIT \n" );
        for ( String join : qOptions.getJoins() ) {
            sb.append( join );
            sb.append( "\n" );
        }
        sb.append( "WHERE G_WORK_ORDER.R_STATUS = 'A' \n" );
        sb.append( "AND G_WORK_ORDER.BUSINESS_UNIT in (:buList) \n" );
        if ( customer != null ) {
            sb.append( "AND G_WORK_ORDER.CUSTOMER_ID = :customerId \n" );
        }
        for ( String crit : qOptions.getCriteria() ) {
            sb.append( crit );
            sb.append( "\n" );
        }
        sb.append( "ORDER BY G_WORK_ORDERS.WORK_ORDER \n" );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "buList", businessUnitList );
        if ( customer != null ) {
            query.setParameter( "customerId", customer );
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
            dto.setTemplateRouteRevUsed( (Long) item[28] );
            dto.setTemplateRouteNumberUsed( (Long) item[29] );
            dto.setWoRoutingTemplate( (String) item[30] );
            dto.setWoRoutingTemplateRev( (Long) item[31] );
            dto.setRouteRev( (Long) item[32] );
            dto.setWhoModifiedRouting( (String) item[33] );
            dto.setDateModifiedRouting( (Date) item[34] );
            dto.setRoutingFromHost( (String) item[35] );
            dto.setMrpRouteRev( (String) item[36] );
            dto.setRepairNumber( (String) item[37] );
            dto.setHostOrganization( (String) item[38] );
            dto.setBusinessUnit( (String) item[39] );
            dto.setRouteReleased( (String) item[40] );
            response.add( dto );
        }
        return response;
    }

}
