// LINT_TAG 9854A0D31CF9C46E40DFA9A61151E3A5041419C55F9A4650B8CDA700AF767FE5
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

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
    
    public List<GRepairOrders> findRepairOrderList ( String bu, String customer, List<String> criteria) {
        List<GRepairOrders> response = new ArrayList<>();

        StringBuilder sb = new StringBuilder( 4092 );
        
        sb.append( "SELECT G_REPAIR_ORDERS.REPAIR_NUMBER, \n" );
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
        sb.append( "G_REPAIR_ORDERS.WHO_MODIFIED, \n" );
        sb.append( "G_REPAIR_ORDERS.PROMISE_DATE \n" );
        sb.append( "FROM G_REPAIR_ORDERS \n" );

        sb.append( "WHERE G_REPAIR_ORDERS.R_STATUS = 'A' \n" );
        sb.append( "AND G_REPAIR_ORDERS.BUSINESS_UNIT = :businessUnit \n" );
        if(!isNull(customer) && !customer.isEmpty()) {
            sb.append("AND G_REPAIR_ORDERS.CUSTOMER_NUMBER = :customer \n");
        }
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
        if(!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        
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
            dto.setPromiseDate((Date) item[18]);
            response.add( dto );
        }

        return response;
    }
    
    @Transactional
    public List<GRepairOrders> getRepairOrderList(GRepairOrders req, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        return getRepairOrderList(session, req, RStatus, businessUnitList);
    }

    public List<GRepairOrders> getRepairOrderList(Session session, GRepairOrders req, String RStatus, List<String> businessUnitList){
        Criteria cr = session.createCriteria(GRepairOrders.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(req.getRepairNumber())){
            if(req.getRepairNumber().contains("%") || req.getRepairNumber().contains("_")){
                cr.add(Restrictions.like("repairNumber", req.getRepairNumber()));
            }else{
                cr.add(Restrictions.eq("repairNumber", req.getRepairNumber()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_")){
                cr.add(Restrictions.like("partNumber", req.getPartNumber()));
            }else{
                cr.add(Restrictions.eq("partNumber", req.getPartNumber()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartRevision())){
            if(req.getPartRevision().contains("%") || req.getPartRevision().contains("_")){
                cr.add(Restrictions.like("partRevision", req.getPartRevision()));
            }else{
                cr.add(Restrictions.eq("partRevision", req.getPartRevision()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getSerialNumber())){
            if(req.getSerialNumber().contains("%") || req.getSerialNumber().contains("_")){
                cr.add(Restrictions.like("serialNumber", req.getSerialNumber()));
            }else{
                cr.add(Restrictions.eq("serialNumber", req.getSerialNumber()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getProblemDescription())){
            if(req.getProblemDescription().contains("%") || req.getProblemDescription().contains("_")){
                cr.add(Restrictions.like("problemDescription", req.getProblemDescription()));
            }else{
                cr.add(Restrictions.eq("problemDescription", req.getProblemDescription()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getCustomerNumber())){
            if(req.getCustomerNumber().contains("%") || req.getCustomerNumber().contains("_")){
                cr.add(Restrictions.like("customerNumber", req.getCustomerNumber()));
            }else{
                cr.add(Restrictions.eq("customerNumber", req.getCustomerNumber()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getServiceRequestNumber())){
            if(req.getServiceRequestNumber().contains("%") || req.getServiceRequestNumber().contains("_")){
                cr.add(Restrictions.like("serviceRequestNumber", req.getServiceRequestNumber()));
            }else{
                cr.add(Restrictions.eq("serviceRequestNumber", req.getServiceRequestNumber()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getRequestType())){
            if(req.getRequestType().contains("%") || req.getRequestType().contains("_")){
                cr.add(Restrictions.like("requestType", req.getRequestType()));
            }else{
                cr.add(Restrictions.eq("requestType", req.getRequestType()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getUnitOfMeasure())){
            if(req.getUnitOfMeasure().contains("%") || req.getUnitOfMeasure().contains("_")){
                cr.add(Restrictions.like("unitOfMeasure", req.getUnitOfMeasure()));
            }else{
                cr.add(Restrictions.eq("unitOfMeasure", req.getUnitOfMeasure()));
            }
        }
        
        if( req.getDateCreated() != null ){
            addDateRestriction(cr, "dateCreated", req.getDateCreated());
        }
        
        if( req.getDateClosed() != null ){
            addDateRestriction(cr, "dateClosed", req.getDateClosed());
        }
        
        if( req.getResolveByDate() != null ){
            addDateRestriction(cr, "resolveByDate", req.getResolveByDate());
        }
        
        if( req.getPromiseDate() != null ){
            addDateRestriction(cr, "promiseDate", req.getPromiseDate());
        }
        
        if( req.getQuantity() != null ){
            cr.add(Restrictions.eq("quantity", req.getQuantity()));
        }
        
        if( req.getQtyReceived() != null ){
            cr.add(Restrictions.eq("qtyReceived", req.getQtyReceived()));
        }
        
        if( req.getQtyShipped() != null ){
            cr.add(Restrictions.eq("qtyShipped", req.getQtyShipped()));
        }
        
        if( req.getQtyInWip() != null ){
            cr.add(Restrictions.eq("qtyInWip", req.getQtyInWip()));
        }
     
        List<GRepairOrders> repairOrders = cr.list();
        
        return repairOrders;
    }
    
    private void addDateRestriction(Criteria cr, String field, Date value){
        cr.add(Restrictions.ge(field, value));
        cr.add(Restrictions.lt(field, dateUtils.addDay(value, 1)));
    }
    
    @Transactional
    public GRepairOrders getRepairOrders (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        return getRepairOrders(session, value, businessUnitList);
    }
    
    public GRepairOrders getRepairOrders (Session session, String value, List<String> businessUnitList){
        Criteria cr = session.createCriteria(GRepairOrders.class);
        cr.add(Restrictions.eq("repairNumber", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        GRepairOrders repairOrder = (GRepairOrders) cr.uniqueResult();   
        return repairOrder;        
    }

    public List<GRepairOrders> getRepairOrderList(String repairNumber, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "repairNumber", repairNumber));
        List<GRepairOrders> repairOrders = queryList(GRepairOrders.class, conditions);
        return repairOrders;
    }
}
