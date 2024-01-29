package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.WorkListResults;
import com.tiptech.tipqadatamodel.dto.WorkListRouting;  
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "WorkOrderDAO")
@Transactional
public class WorkOrderDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(WorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    public GWorkOrders getGWorkOrder(String workOrder, String businessUnit) {
        return getGWorkOrder(workOrder, businessUnit, null, null);
    }
    
    public GWorkOrders getGWorkOrder(String workOrder, String businessUnit, String partNum, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWorkOrders> criteria = builder.createQuery(GWorkOrders.class);
        Root<GWorkOrders> root = criteria.from(GWorkOrders.class);

        final List<Predicate> predicates = new ArrayList<>(4);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        if(StringUtils.isNotEmpty(partNum)) {
            predicates.add(builder.equal(root.get("partNumber"), partNum));
        }
        if(StringUtils.isNotEmpty(rStatus)) {
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GWorkOrders> result = session.createQuery(criteria).getResultList();
        
        if(result.isEmpty()) {
            return null;
        }
        return result.get(0);
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(String workOrder, String businessUnit, Long routeRev) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWorkOrderOperationSteps.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("routeRev", routeRev));
        List <GWorkOrderOperationSteps> gWorkOrderOperationStepsList = cr.list();
        return gWorkOrderOperationStepsList;
    }
    public List<GWorkOrderOperationSteps> getHandheldWOOperationAndStepOrderSub(String workOrder, String businessUnit, long stepOrder){
        StringBuilder sql = new StringBuilder(2048);
        //sql.append("select WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, ROUTE_REV ");
        sql.append("select * ");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS W ");
        sql.append("where WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT  and STEP_ORDER = :stepOrder ");
        sql.append(" and R_STATUS = :R_STATUS and ROUTE_REV = ");
        sql.append(" (select max(ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS ");
        sql.append("  where WORK_ORDER = W.WORK_ORDER and BUSINESS_UNIT = W.BUSINESS_UNIT ");
        sql.append("   and R_STATUS = W.R_STATUS and OPERATION_CODE = W.OPERATION_CODE ");
        sql.append("   and STEP_ORDER = W.STEP_ORDER and STEP_ORDER_SUB = W.STEP_ORDER_SUB) ");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("R_STATUS", "A");
        query.setParameter("stepOrder", stepOrder);
        List<GWorkOrderOperationSteps> responseList = query.list();        
        return responseList;
    }
    public GWorkOrderOperationSteps getGWorkOrderOperationStep(String workOrder, String operationCode, String stepOrder, String stepOrderSub, String businessUnit, String masterBusinessUnit) {
        GWorkOrderOperationSteps response = null;
        Session session = sessionFactory.getCurrentSession();
        //Build the query string:
        StringBuilder sql = new StringBuilder(512);
        sql.append("Select * \n");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS \n");
        sql.append("where STEP_SN = ( \n");
        sql.append("  Select Max(STEP_SN) \n");
        sql.append("  from G_WORK_ORDER_OPERATION_STEPS \n");
        sql.append("  where (WORK_ORDER = :workOrder) \n");
        sql.append("  and (OPERATION_CODE = :operation) \n");
        sql.append("  and (STEP_ORDER = :stepOrder) \n");
        sql.append("  and (STEP_ORDER_SUB = :stepOrderSub) \n");
        sql.append("  and business_unit in (:businessUnit, :masterBusinessUnit) \n");
        sql.append("  ) \n");
        sql.append("and business_unit in (:businessUnit, :masterBusinessUnit) \n");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("operation", operationCode);
        query.setParameter("stepOrder", Long.parseLong(stepOrder));
        query.setParameter("stepOrderSub", Long.parseLong(stepOrderSub));
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        
        Object[] queryResponse = (Object[])query.uniqueResult();
        if(queryResponse != null){
            response = new GWorkOrderOperationSteps(queryResponse);
        }
        
        return response;
    }
    
    public void saveGWorkOrders(GWorkOrders gWorkOrders) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gWorkOrders);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void saveGWorkOrderOperationSteps(GWorkOrderOperationSteps gWorkOrderOperationSteps){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gWorkOrderOperationSteps);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    //This method fetches the list of Work Order Operations, Step order, and Sub Step 
    //for a given Work Order and Business Unit from G_WORK_ORDER_OPERATIONS_STEPS using the latest ROUTE_REV                                
    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(String workOrder, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        //sql.append("select WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, ROUTE_REV ");
        sql.append("select * ");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS W ");
        sql.append("where WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" and R_STATUS = :R_STATUS and ROUTE_REV = ");
        sql.append(" (select max(ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS ");
        sql.append("  where WORK_ORDER = W.WORK_ORDER and BUSINESS_UNIT = W.BUSINESS_UNIT ");
        sql.append("   and R_STATUS = W.R_STATUS and OPERATION_CODE = W.OPERATION_CODE ");
        sql.append("   and STEP_ORDER = W.STEP_ORDER and STEP_ORDER_SUB = W.STEP_ORDER_SUB) ");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("R_STATUS", "A");
        List<GWorkOrderOperationSteps> responseList = query.list();        
        return responseList;
    }
    
    public List<GWorkOrderOperationSteps> getGWorkOrderOpInspectSteps(String workOrder, String businessUnit, String devHist) {
        StringBuilder sql = new StringBuilder(2048);
        //sql.append("select WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, ROUTE_REV ");
        sql.append("select W.* ");
        sql.append("from G_WORK_ORDER_OPERATION_STEPS W \n");
        sql.append("inner join G_OPERATION OP on OP.OPERATION_CODE = W.OPERATION_CODE AND OP.BUSINESS_UNIT = W.BUSINESS_UNIT \n");
        sql.append("where W.WORK_ORDER = :workOrder and W.BUSINESS_UNIT = :busUnit \n");
        sql.append("and W.R_STATUS = 'A' ");
        sql.append("and W.LAUNCH_EXTERNAL_TYPE = 'I' \n");
        if (StringUtils.isNotEmpty(devHist)) {
            sql.append("and OP.USE_AS_DEVHIST_REC = :devHist ");
        }
        sql.append("and ROUTE_REV = ");
        sql.append(" (select max(ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS ");
        sql.append("  where WORK_ORDER = W.WORK_ORDER and BUSINESS_UNIT = W.BUSINESS_UNIT ");
        sql.append("   and R_STATUS = W.R_STATUS and OPERATION_CODE = W.OPERATION_CODE ");
        sql.append("   and STEP_ORDER = W.STEP_ORDER and STEP_ORDER_SUB = W.STEP_ORDER_SUB) \n");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("workOrder", workOrder);
        query.setParameter("busUnit", businessUnit);
        if (StringUtils.isNotEmpty(devHist)) {
            query.setParameter("devHist", devHist);
        }
        List<GWorkOrderOperationSteps> responseList = query.list();
        if (responseList == null) {
            responseList = new ArrayList<>();
        }
        return responseList;
    }
    
    public List<WorkListResults> getWoList(String partNumber,String workOrder, String workCenter,String factoryCode,String currentOperation,String warehouse,String lastOperation,String serialNumber,String dateReleased1,String workOrderStatus,String businessUnit,long maxRecordCount, String masterBusinessUnit, String projectAccess1, String activateProjAccs, Long sigNumOfPrjCh, String inclNullProjects, String loginId) throws ParseException{
        Date dateReleased = null;
        if(dateReleased1 != null){
            if(!dateReleased1.isEmpty()){
            String startDateString = dateReleased1;
            DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
            try {
                dateReleased = df.parse(startDateString);
            } catch (ParseException e) {
                e.printStackTrace();
            }
//            System.out.println("dateReleased "+dateReleased1);
//            Date dateREL = new Date(dateReleased1);
//            System.out.println("dateREL "+dateREL);
//            SimpleDateFormat asd = new SimpleDateFormat("dd-MMM-yy");
//            String dateRelease2 = new SimpleDateFormat("dd-MMM-yy").format(dateREL);
//            System.out.println("dateRelease2 "+dateRelease2);
//            dateReleased = new Date(dateReleased1); //asd.parse(dateRelease2);
            }
        }
        
        
       
        System.out.println("dateReleased "+dateReleased);
        System.out.println("projectAccess1 "+projectAccess1);
        System.out.println("activateProjAccs "+activateProjAccs);
        System.out.println("sigNumOfPrjCh "+sigNumOfPrjCh);
        System.out.println("inclNullProjects "+inclNullProjects);
        System.out.println("loginId "+loginId);
        System.out.println("workOrderStatus "+workOrderStatus);
        List<WorkListResults> response = new ArrayList();
        
        if (businessUnit != null){
            
            StringBuilder rvSubQuery = new StringBuilder(200)
                    .append("WITH RV AS\n")
                    .append("  (SELECT BUSINESS_UNIT,\n")
                    .append("    WORK_ORDER,\n")
                    .append("    MAX(STEP_SN) AS STEP_SN\n")
                    .append("  FROM G_WORK_ORDER_OPERATION_STEPS A1\n")
                    .append("  WHERE R_STATUS    = 'A'\n")
                    .append("  AND BUSINESS_UNIT = :businessUnit\n")
                    .append("  AND ROUTE_REV    <=\n")
                    .append("    (SELECT MAX(ROUTE_REV)\n")
                    .append("    FROM G_WORK_ORDER_OPERATION_STEPS A2\n")
                    .append("    WHERE A1.WORK_ORDER   = A2.WORK_ORDER\n")
                    .append("    AND A1.BUSINESS_UNIT  = A2.BUSINESS_UNIT\n")
                    .append("    AND A1.STEP_ORDER     = A2.STEP_ORDER\n")
                    .append("    AND A1.STEP_ORDER_SUB = A2.STEP_ORDER_SUB\n")
                    .append("    )\n")
                    .append("  GROUP BY BUSINESS_UNIT,\n")
                    .append("    WORK_ORDER,\n")
                    .append("    GROUP_ID\n")
                    .append("  )");
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            
            if((ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) && (workCenter != null || currentOperation != null || lastOperation != null)){
                sql.append(rvSubQuery.toString());
            }

            sql.append("SELECT G.WORK_ORDER,\n" +
            "  G.PART_NUMBER,\n" +
            "  G.WORK_ORDER_STATUS,\n" +
            "  G.PART_REVISION,\n" +
            "  G.PROJECT,\n" +
            "  G.ORDER_QTY,\n" +
            "  G.SCH_COMPLETE_DATE,\n" +
            "  G.ROUTE_REV,\n" +
//            "  count(G.WORK_ORDER) AS record_count,\n" +
            "  COALESCE(\n" +
            "  (SELECT H.PART_IS_ON_HOLD\n" +
            "  FROM G_ITEM_MASTER_HOLD H\n" +
            "  WHERE H.PART_NUMBER  = G.PART_NUMBER\n" +
            "  AND H.BUSINESS_UNIT IN (G.BUSINESS_UNIT, :masterBusinessUnit)\n" +
            "  AND H.HOLDSN         =\n" +
            "    (SELECT MAX(HOLDSN)\n" +
            "    FROM G_ITEM_MASTER_HOLD\n" +
            "    WHERE PART_NUMBER = H.PART_NUMBER\n" +
            "    AND BUSINESS_UNIT = H.BUSINESS_UNIT\n" +
            "    )\n" +
            "  ), 'F') AS PART_HELD,\n" +
            "  COALESCE(\n" +
            "  (SELECT DISTINCT 'T'\n" +
            "  FROM NONCONFORM N\n" +
            "  WHERE N.NC_PN        = G.PART_NUMBER\n" +
            "  AND N.BUSINESS_UNIT  = G.BUSINESS_UNIT\n" +
            "  AND N.NC_STATUS NOT IN ('VD','CLS')\n" +
            "  ), 'F') AS OPEN_NC\n" +
            "FROM g_work_orders G\n" +
            "WHERE G.r_status    = 'A'\n" +
            "AND G.business_unit = :businessUnit\n");
            
            if (partNumber != null) {
                if(partNumber.contains("%") || partNumber.contains("_")) {
                    sql.append("AND G.PART_NUMBER like :partNumber\n");
                } else {
                    sql.append("AND G.PART_NUMBER = :partNumber\n");
                }
            }
            
            if(workOrder != null)
            {
                if(workOrder.contains("%") || workOrder.contains("_") )
                {
                    sql.append("AND G.WORK_ORDER like :workOrder\n");
                }
                else{
                    sql.append("AND G.WORK_ORDER = :workOrder\n");
                }
            }
            
            if(dateReleased != null)
            {
                    sql.append("AND G.JOBDATE  = :dateReleased\n");   
            }
            
            if(factoryCode != null)
            {
                if(factoryCode.contains("%") || factoryCode.contains("_") )
                {
                    sql.append("AND G.FACTORY_CODE like :factoryCode\n");
                }
                else{
                    sql.append("AND G.FACTORY_CODE = :factoryCode\n");
                }
            }
            
            if(warehouse != null)
            {
                if(warehouse.contains("%") || warehouse.contains("_") )
                {
                    sql.append("AND G.WAREHOUSE like :warehouse\n");
                }
                else{
                    sql.append("AND G.WAREHOUSE = :warehouse\n");
                }
            }
            
            if(serialNumber != null)
            {
                if(serialNumber.contains("%") || serialNumber.contains("_") )
                {
                    sql.append("AND (G.WORK_ORDER IN (SELECT WORK_ORDER FROM G_SERIAL_ASSIGN S WHERE S.SERIALNUM like :serialNumber AND S.BUSINESS_UNIT = :businessUnit))\n");
                }
                else{
                    sql.append("AND (G.WORK_ORDER IN (SELECT WORK_ORDER FROM G_SERIAL_ASSIGN S WHERE S.SERIALNUM = :serialNumber AND S.BUSINESS_UNIT = :businessUnit))\n");
                }
            }
            
            if(workOrderStatus != null){
                
                if("Both".equals(workOrderStatus)){
                    sql.append("AND (G.WORK_ORDER_STATUS = 'REL' OR G.WORK_ORDER_STATUS = 'WIP')\n");
                }
                else{
                    sql.append("AND G.WORK_ORDER_STATUS = :workOrderStatus\n");
                }
            }
            
            if(workCenter != null || currentOperation != null || lastOperation != null)
            {  
                    sql.append("AND EXISTS\n ("); 
                     if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                         sql.append(rvSubQuery.toString());
                     }
            
            if(workCenter != null){
                
                sql.append(" SELECT 1\n" +
                "FROM G_WORK_ORDER_OPERATION_STEPS R,\n" +
                "  RV\n" +
                "WHERE R.BUSINESS_UNIT = :businessUnit\n" +
                "AND RV.WORK_ORDER     = G.WORK_ORDER\n" +
                "AND R.STEP_SN         = RV.STEP_SN\n");
                
                if(workCenter.contains("%") || workCenter.contains("_") )
                {
                    sql.append("AND R.WORK_CENTER like :workCenter\n");
                }
                else{
                    sql.append("AND R.WORK_CENTER = :workCenter\n");
                }

            }
            
        
            if(lastOperation != null){
                
                if(workCenter != null){
                    sql.append("INTERSECT\n");
                }
                sql.append("SELECT 1\n" +
                "FROM G_WORK_ORDER_OPERATION_STEPS R0,\n" +
                "  (SELECT MAX(R.STEP_ORDER) AS STEP_ORDER,\n" +
                "    MAX(R.STEP_ORDER_SUB)   AS STEP_ORDER_SUB,\n" +
                "    R.WORK_ORDER\n" +
                "  FROM G_WORK_ORDER_OPERATION_STEPS R,\n" +
                "    RV\n" +
                "  WHERE R.BUSINESS_UNIT   = :businessUnit\n" +
                "  AND RV.WORK_ORDER       = R.WORK_ORDER\n" +
                "  AND R.STEP_SN           = RV.STEP_SN\n" +
                "  AND R.OPERATION_STATUS = 'C'\n" +
                "  GROUP BY R.WORK_ORDER    \n" +
                "  ) R1\n" +
                "WHERE R0.STEP_ORDER      = R1.STEP_ORDER\n" +
                "AND R0.STEP_ORDER_SUB    = R1.STEP_ORDER_SUB\n" +
                "AND R0.WORK_ORDER        = R1.WORK_ORDER\n" +
                "AND R0.BUSINESS_UNIT     = :businessUnit\n" +
                "AND R0.WORK_ORDER        = G.WORK_ORDER\n" +
                "AND R0.OPERATION_STATUS = 'C'\n");
                
                if(lastOperation.contains("%") || lastOperation.contains("_") )
                {
                    sql.append("AND R0.OPERATION_CODE like :lastOperation\n");
                }
                else{
                    sql.append("AND R0.OPERATION_CODE = :lastOperation\n");
                }
            } 
            
            if(currentOperation != null)
            {
                if(workCenter != null || lastOperation != null){
                    sql.append("INTERSECT\n");
                }
                
                sql.append("SELECT 1\n" +
                "FROM G_WORK_ORDER_OPERATION_STEPS R0,\n" +
                "  (SELECT MIN(R.STEP_ORDER) AS STEP_ORDER,\n" +
                "    MIN(R.STEP_ORDER_SUB)   AS STEP_ORDER_SUB, R.WORK_ORDER\n" +
                "  FROM G_WORK_ORDER_OPERATION_STEPS R,\n" +
                "    RV\n" +
                "  WHERE R.BUSINESS_UNIT  = :businessUnit\n" +
                "  AND RV.WORK_ORDER      = R.WORK_ORDER\n" +
                "  AND R.STEP_SN          = RV.STEP_SN\n" +
                "  AND R.OPERATION_STATUS <> 'C'\n" +
                "  GROUP BY R.WORK_ORDER\n" +
                "  ) R1\n" +
                "WHERE R0.STEP_ORDER     = R1.STEP_ORDER\n" +
                "AND R0.STEP_ORDER_SUB   = R1.STEP_ORDER_SUB\n" +
                "AND R0.WORK_ORDER       = R1.WORK_ORDER\n" +
                "AND R0.BUSINESS_UNIT    = :businessUnit\n" +
                "AND R0.WORK_ORDER       = G.WORK_ORDER\n" +
                "AND R0.OPERATION_STATUS <> 'C'\n");
                
                if(currentOperation.contains("%") || currentOperation.contains("_")){
                
                   sql.append("AND R0.OPERATION_CODE like :currentOperation\n");
                }
                else
                {
                    sql.append("AND R0.OPERATION_CODE = :currentOperation\n");
                }
                    
                }
                sql.append(") \n");
            }
            
//            boolean inclNullProjs = Boolean.parseBoolean(inclNullProjects);
            ProjectAccess projAccess = new ProjectAccess();
            String projFilteredQuery = projAccess.CreateProjectSQL("G.PROJECT",projectAccess1, loginId, businessUnit, sigNumOfPrjCh, inclNullProjects);
            sql.append(projFilteredQuery);

            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query = projAccess.ProjAccessDataBind(query, loginId, businessUnit);
            
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("masterBusinessUnit", ((masterBusinessUnit != null) ? masterBusinessUnit : StringHelper.EMPTY_STRING));
            if (partNumber != null){
                query.setParameter("partNumber", partNumber);
            }
            if (workOrder != null){
                query.setParameter("workOrder", workOrder);
            }
            if (dateReleased != null){
                query.setParameter("dateReleased", dateReleased);
            }
            if (factoryCode != null){
                query.setParameter("factoryCode", factoryCode);
            }
            if (warehouse != null){
                query.setParameter("warehouse", warehouse);
            }
            if (serialNumber != null){
                query.setParameter("serialNumber", serialNumber);
            }
            if (workCenter != null){
                query.setParameter("workCenter", workCenter);
            }
            if (lastOperation != null){
                query.setParameter("lastOperation", lastOperation);
            }
             if (currentOperation != null){
                query.setParameter("currentOperation", currentOperation);
            }
            if (workOrderStatus != null && !("Both".equals(workOrderStatus))){
                query.setParameter("workOrderStatus", workOrderStatus);
            }
            if (maxRecordCount > 0) {
                query.setMaxResults((int) maxRecordCount);
            }
            logger.debug(sql.toString());
            //Get query response and convert it to required return object:
            List<Object[]> mainQueryResponse = query.list();
            WorkListResults woList = null;
//            if (maxRecordCount > 0) {
//                query.setMaxResults((int) maxRecordCount);
//            }
            if(mainQueryResponse.size() > 1000){
                WorkListResults woItem = new WorkListResults();
                woItem.setMessage("So many records");
                woItem.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.add(woItem);
                return response;
            }
           
            StringBuilder sql_sub_query = new StringBuilder(2048);
             sql_sub_query.append("SELECT OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB,OPERATION_STATUS, LAUNCH_EXTERNAL_TYPE, WORK_CENTER,WHO_MODIFIED_STEP,DATE_MODIFIED_STEP,OP_CONTROL_INSPECTION,OP_CONTROL_MANUFACTURING,OP_CONTROL_OSP, WORK_ORDER \n" +
                "FROM G_WORK_ORDER_OPERATION_STEPS R\n" +
                "WHERE R.BUSINESS_UNIT = :businessUnit AND R.R_STATUS = 'A'\n" +
                "AND R.STEP_SN        IN\n" +
                "  (SELECT MAX(STEP_SN) AS STEP_SN\n" +
                "  FROM G_WORK_ORDER_OPERATION_STEPS A1\n" +
                "  WHERE WORK_ORDER = :workOrder\n" +
                "  AND BUSINESS_UNIT = :businessUnit\n" +
                "  AND ROUTE_REV    <= :route_rev\n" +
                "  GROUP BY GROUP_ID) \n" +
                "  ORDER by STEP_ORDER, STEP_ORDER_SUB");
            System.out.println("Subquery : "+sql_sub_query.toString());
            for (Object[] record : mainQueryResponse){
                woList = new WorkListResults();
                
                woList.updateObject(record);
               
                
                NativeQuery query1 = session.createNativeQuery(sql_sub_query.toString());
                
                //Add parameters in:
                query1.setParameter("businessUnit", businessUnit);
                query1.setParameter("workOrder", record[0]);
                query1.setParameter("route_rev", record[7]);
                
                List<WorkListRouting> woRouteResponse = new ArrayList();
                
                List<Object[]> subQueryResponse = query1.list();
                
                WorkListRouting woRoutingList = null;
                
                for(Object[] record1 : subQueryResponse){
                    woRoutingList = new WorkListRouting();
                    woRoutingList.updateObject(
                            record1,
                            woList.getPartNumber(),
                            woList.getOrderQty());
                    woRouteResponse.add(woRoutingList);
                }
                
                Collections.sort(woRouteResponse, (Object o1, Object o2) -> {
                    WorkListRouting woListRouting1 = (WorkListRouting)o1;
                    WorkListRouting woListRouting2 = (WorkListRouting)o2;
                    int result = Long.compare(woListRouting1.getStepOrder(), woListRouting2.getStepOrder());
                    if(result == 0) {
                        result = Long.compare(woListRouting1.getStepOrderSub(), woListRouting2.getStepOrderSub());
                    }
                    return result;
                });
                if (!woRouteResponse.isEmpty()) {
                    woList.setWorkListRouting(woRouteResponse);
                    response.add(woList);
                }
            }
       
        }
        return response;      
    }
    

    /**
     * This method fetches the list of Work Order Operations.
     * @param workOrderList
     * @param businessUnit
     * @return 
     */
    public List<String> getFilteredWorkOrderRecordsForManufacturedPart(List<String> workOrderList, String businessUnit) {
        String sql = " SELECT WORK_ORDER FROM G_WORK_ORDERS GWO " +
                " WHERE GWO.WORK_ORDER IN (:WORK_ORDER_LIST) " +
                " AND GWO.BUSINESS_UNIT = :BUSINESS_UNIT " +
                " AND NOT EXISTS "
                + " ( SELECT * FROM CFG_WORK_ORDERS_EXCLUSION CWOE WHERE "
                    + " CWOE.WORK_ORDER_TYPE = GWO.WORK_ORDER_TYPE AND "
                    + " CWOE.HOST_ORGANIZATION = GWO.HOST_ORGANIZATION AND "
                    + " CWOE.BUSINESS_UNIT = GWO.BUSINESS_UNIT"
                + " ) ";
     
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameterList("WORK_ORDER_LIST", workOrderList);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List<String> workOrders = query.list();
        return workOrders;
    }
    
    public GWorkOrderOperationSteps getWorkOrderOperationStep(Session session, String busUnit, String workOrder, String opCode, Long stepOrder, Long stepOrderSub) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWorkOrderOperationSteps> criteria = builder.createQuery(GWorkOrderOperationSteps.class);
        Root<GWorkOrderOperationSteps> root = criteria.from(GWorkOrderOperationSteps.class);

        final List<Predicate> predicates = new ArrayList<>(6);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        predicates.add(builder.equal(root.get("operationCode"), opCode));
        if (stepOrder != null) {
            predicates.add(builder.equal(root.get("stepOrder"), stepOrder));
        }
        if (stepOrderSub != null) {
            predicates.add(builder.equal(root.get("stepOrderSub"), stepOrderSub));
        }
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        GWorkOrderOperationSteps response = null;
        List<GWorkOrderOperationSteps> rlist = session.createQuery(criteria).getResultList();
        if (!rlist.isEmpty()) {
            response = rlist.get(0);
        }
        return response;
    }
}
