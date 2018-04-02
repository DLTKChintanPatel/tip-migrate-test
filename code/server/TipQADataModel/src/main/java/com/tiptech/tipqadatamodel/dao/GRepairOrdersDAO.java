package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository( value = "gRepairOrdersDAO" )
@Transactional
public class GRepairOrdersDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger( GRepairOrders.class );
    
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GRepairOrders> findRepairOrderList ( String bu, List<String> criteria, List<String> joins) {
        List<GRepairOrders> response = new ArrayList<>();

        StringBuilder sb = new StringBuilder( 4092 );
        if ( joins.size() > 0 ) {
            sb.append( "SELECT DISTINCT G_REPAIR_ORDERS.REPAIR_NUMBER, \n" );
        } else {
            sb.append( "SELECT G_REPAIR_ORDERS.REPAIR_NUMBER, \n" );
        }
        sb.append( "G_REPAIR_ORDERS.PART_NUMBER, \n" );
        sb.append( "G_REPAIR_ORDERS.PART_REVISION, \n" );
        sb.append( "G_REPAIR_ORDERS.SERIAL_NUMBER, \n" );
        sb.append( "G_REPAIR_ORDERS.PROBLEM_DESCRIPTION, \n" );
        sb.append( "G_REPAIR_ORDERS.CUSTOMER_NUMBER, \n" );
        sb.append( "G_REPAIR_ORDERS.SERVICE_REQUEST_NUMBER, \n" );
        sb.append( "G_REPAIR_ORDERS.REQUEST_TYPE, \n" );
        sb.append( "G_REPAIR_ORDERS.DATE_CREATED, \n" );
        sb.append( "G_REPAIR_ORDERS.DATE_CLOSED, \n" );
        sb.append( "G_REPAIR_ORDERS.RESOLVE_BY_DATE, \n" );
        sb.append( "G_REPAIR_ORDERS.UNIT_OF_MEASURE, \n" );
        sb.append( "G_REPAIR_ORDERS.QUANTITY, \n" );
        sb.append( "G_REPAIR_ORDERS.QTY_RECEIVED, \n" );
        sb.append( "G_REPAIR_ORDERS.QTY_SHIPPED, \n" );
        sb.append( "G_REPAIR_ORDERS.QTY_IN_WIP, \n" );
        sb.append( "G_REPAIR_ORDERS.DATE_MODIFIED, \n" );
        sb.append( "G_REPAIR_ORDERS.WHO_MODIFIED \n" );
        sb.append( "FROM G_REPAIR_ORDERS \n" );
        for ( String join : joins ) {
            sb.append( join );
            sb.append( " \n" );
        }
        sb.append( "WHERE G_REPAIR_ORDERS.R_STATUS = 'A' \n" );
        sb.append( "AND G_REPAIR_ORDERS.BUSINESS_UNIT = :businessUnit \n" );
        for ( String line : criteria ) {
            sb.append( "AND " );
            sb.append( line );
            sb.append( " \n" );
        }
        sb.append( "ORDER BY G_REPAIR_ORDERS.REPAIR_NUMBER \n" );

        logger.debug( sb.toString() );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameter( "businessUnit", bu );
        
        List<Object[]> qlist = query.list();

        for ( Object item[] : qlist ) {
            GRepairOrders dto = new GRepairOrders();
            dto.setRepairNumber((String) item[0] );
            dto.setPartNumber( (String) item[1] );
            dto.setPartRevision((String) item[2] );
            dto.setSerialNumber((String) item[3]);
            dto.setProblemDescription((String) item[4] );
            dto.setCustomerNumber((String) item[5]);
            dto.setServiceRequestNumber((String) item[6]);
            dto.setRequestType((String) item[7]);
            dto.setDateCreated((Date) item[8]);
            dto.setDateClosed((Date) item[9]);
            dto.setResolveByDate((Date) item[10]);
            dto.setUnitOfMeasure((String) item[11]);
            dto.setQuantity((BigDecimal) item[12]);
            dto.setQtyReceived((BigDecimal) item[13]);
            dto.setQtyShipped((BigDecimal) item[14]);
            dto.setQtyInWip((BigDecimal) item[15]);
            dto.setDateModified((Date) item[16]);
            dto.setWhoModified((String) item[17]);
            response.add( dto );
        }

        return response;
    }
}
