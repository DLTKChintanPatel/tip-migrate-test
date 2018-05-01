package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.UpdateWorkOrderOperationStepsRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkListResults;
import com.tiptech.tipqadatamodel.dto.WorkListRouting;  
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsResponseDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import static jdk.internal.dynalink.support.Guards.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWorkOrders.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GWorkOrders gWorkOrders = (GWorkOrders) cr.uniqueResult();
        return gWorkOrders;
    }

    public List<GWorkOrderOperationSteps> getGWorkOrderOperationSteps(String workOrder, String businessUnit, Long routeRev) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GWorkOrderOperationSteps.class);
//        cr.add(Restrictions.eq("workOrder", workOrder));
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("routeRev", routeRev));
//        List <GWorkOrderOperationSteps> gWorkOrderOperationStepsList = cr.list();

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select * from G_WORK_ORDER_OPERATION_STEPS op ");
        sql.append("where STEP_SN in (select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos");
        sql.append(" where (WORK_ORDER = :WORK_ORDER)");
        sql.append(" and ((ALT_OPERATION IS NULL) or (ALT_OPERATION in ('N', '')))");
        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
        sql.append(" and (ROUTE_REV <= :ROUTE_REV)");
        sql.append(" group by GROUP_ID) ");
        sql.append("and (BUSINESS_UNIT = :BUSINESS_UNIT) and (R_STATUS = 'A')");
        sql.append("order by STEP_ORDER, STEP_ORDER_SUB");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("ROUTE_REV", routeRev);
        List<GWorkOrderOperationSteps> responseList = query.list();        

        return responseList;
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
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("R_STATUS", "A");
        List<GWorkOrderOperationSteps> responseList = query.list();        
        return responseList;
    }
    
    public List<WorkListResults> getWoList(String partNumber, 
                                            String workOrder, 
                                            String workCenter, 
                                            String factoryCode, 
                                            String currentOperation, 
                                            String warehouse,
                                            String lastOperation, 
                                            String serialNumber, 
                                            String dateReleased1, 
                                            String workOrderStatus, 
                                            List<String> businessUnits, 
                                            long maxRecordCount, 
                                            String projectAccess1, 
                                            String activateProjAccs, 
                                            Long sigNumOfPrjCh, 
                                            String inclNullProjects, 
                                            String loginId) throws ParseException{
        Date dateReleased = null;
        if (dateReleased1 != null) {
            if (!dateReleased1.isEmpty()) {
                String startDateString = dateReleased1;
                DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
                
                try {
                    dateReleased = df.parse(startDateString);
                } catch (ParseException e) {
                    e.printStackTrace();
                }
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
        
        if (businessUnits != null) {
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
            
            if ((ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) && 
                    (workCenter != null || currentOperation != null || lastOperation != null)) {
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
                "  AND H.BUSINESS_UNIT IN :businessUnits\n" +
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
                "AND G.BUSINESS_UNIT = :businessUnit\n");
            
            if (partNumber != null) {
                if(partNumber.contains("%") || partNumber.contains("_")) {
                    sql.append("AND G.PART_NUMBER like :partNumber\n");
                } else {
                    sql.append("AND G.PART_NUMBER = :partNumber\n");
                }
            }
            
            if (workOrder != null) {
                if (workOrder.contains("%") || workOrder.contains("_")) {
                    sql.append("AND G.WORK_ORDER like :workOrder\n");
                }
                else {
                    sql.append("AND G.WORK_ORDER = :workOrder\n");
                }
            }
            
            if (dateReleased != null) {
                sql.append("AND G.JOBDATE  = :dateReleased\n");   
            }
            
            if (factoryCode != null) {
                if (factoryCode.contains("%") || factoryCode.contains("_")) {
                    sql.append("AND G.FACTORY_CODE like :factoryCode\n");
                }
                else {
                    sql.append("AND G.FACTORY_CODE = :factoryCode\n");
                }
            }
            
            if (warehouse != null)
            {
                if (warehouse.contains("%") || warehouse.contains("_")) {
                    sql.append("AND G.WAREHOUSE like :warehouse\n");
                }
                else {
                    sql.append("AND G.WAREHOUSE = :warehouse\n");
                }
            }
            
            if (serialNumber != null)
            {
                if (serialNumber.contains("%") || serialNumber.contains("_")) {
                    sql.append("AND (G.WORK_ORDER IN (SELECT WORK_ORDER FROM G_SERIAL_ASSIGN S WHERE S.SERIALNUM like :serialNumber AND S.BUSINESS_UNIT = :businessUnit))\n");
                }
                else {
                    sql.append("AND (G.WORK_ORDER IN (SELECT WORK_ORDER FROM G_SERIAL_ASSIGN S WHERE S.SERIALNUM = :serialNumber AND S.BUSINESS_UNIT = :businessUnit))\n");
                }
            }
            
            if (workOrderStatus != null) {
                if("Both".equals(workOrderStatus)) {
                    sql.append("AND (G.WORK_ORDER_STATUS = 'REL' OR G.WORK_ORDER_STATUS = 'WIP')\n");
                }
                else {
                    sql.append("AND G.WORK_ORDER_STATUS = :workOrderStatus\n");
                }
            }
            
            if (workCenter != null || currentOperation != null || lastOperation != null) {  
                sql.append("AND EXISTS\n ("); 
                
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append(rvSubQuery.toString());
                }
            
                if (workCenter != null) {
                    sql.append(" SELECT 1\n" +
                        "FROM G_WORK_ORDER_OPERATION_STEPS R,\n" +
                        "  RV\n" +
                        "WHERE R.BUSINESS_UNIT = :businessUnit\n" +
                        "AND RV.WORK_ORDER     = G.WORK_ORDER\n" +
                        "AND R.STEP_SN         = RV.STEP_SN\n");

                    if (workCenter.contains("%") || workCenter.contains("_")) {
                        sql.append("AND R.WORK_CENTER like :workCenter\n");
                    }
                    else {
                        sql.append("AND R.WORK_CENTER = :workCenter\n");
                    }
                }

                if (lastOperation != null) {
                    if(workCenter != null) {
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

                    if (lastOperation.contains("%") || lastOperation.contains("_")) {
                        sql.append("AND R0.OPERATION_CODE like :lastOperation\n");
                    }
                    else {
                        sql.append("AND R0.OPERATION_CODE = :lastOperation\n");
                    }
                } 

                if (currentOperation != null) {
                    if(workCenter != null || lastOperation != null) {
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

                    if(currentOperation.contains("%") || currentOperation.contains("_")) {
                       sql.append("AND R0.OPERATION_CODE like :currentOperation\n");
                    }
                    else {
                        sql.append("AND R0.OPERATION_CODE = :currentOperation\n");
                    }   
                }
                
                sql.append(") \n");
            }
            
//            boolean inclNullProjs = Boolean.parseBoolean(inclNullProjects);
            String primaryBusinessUnit = businessUnits.get(0);

            ProjectAccess projAccess = new ProjectAccess();
            String projFilteredQuery = projAccess.CreateProjectSQL("G.PROJECT", projectAccess1, loginId, primaryBusinessUnit, sigNumOfPrjCh, inclNullProjects);
            sql.append(projFilteredQuery);

            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());

            query = projAccess.ProjAccessDataBind(query, loginId, primaryBusinessUnit);
            
            //Add parameters in:
            query.setParameterList("businessUnits", businessUnits);
            query.setParameter("businessUnit", primaryBusinessUnit);
            
            if (partNumber != null) {
                query.setParameter("partNumber", partNumber);
            }
            if (workOrder != null) {
                query.setParameter("workOrder", workOrder);
            }
            if (dateReleased != null) {
                query.setParameter("dateReleased", dateReleased);
            }
            if (factoryCode != null) {
                query.setParameter("factoryCode", factoryCode);
            }
            if (warehouse != null) {
                query.setParameter("warehouse", warehouse);
            }
            if (serialNumber != null) {
                query.setParameter("serialNumber", serialNumber);
            }
            if (workCenter != null) {
                query.setParameter("workCenter", workCenter);
            }
            if (lastOperation != null) {
                query.setParameter("lastOperation", lastOperation);
            }
             if (currentOperation != null) {
                query.setParameter("currentOperation", currentOperation);
            }
            if (workOrderStatus != null && !("Both".equals(workOrderStatus))) {
                query.setParameter("workOrderStatus", workOrderStatus);
            }
            if (maxRecordCount > 0) {
                query.setMaxResults((int) maxRecordCount);
            }
            logger.debug(sql.toString());
            //Get query response and convert it to required return object:
            List<Object[]> mainQueryResponse = query.list();
            WorkListResults woList;

            if (mainQueryResponse.size() > 1000) {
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
            
            for (Object[] record : mainQueryResponse) {
                woList = new WorkListResults();
                
                woList.updateObject(record);

                SQLQuery query1 = session.createSQLQuery(sql_sub_query.toString());
                
                //Add parameters in:
                query1.setParameter("businessUnit", primaryBusinessUnit);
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
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameterList("WORK_ORDER_LIST", workOrderList);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List<String> workOrders = query.list();
        return workOrders;
    }
    
    
    public WorkOrderOperationsListResponseDTO getWorkOrderOperationsList(String workOrder, String businessUnit, List<String> businessUnitList, long routeRev){
        
        String sql = "  SELECT G_WORK_ORDER_OPERATION_STEPS.*,\n" +
            "         G_OPERATION_HIST.OPERATION_DESC,\n" +
            "         (SELECT ORDER_QTY\n" +
            "            FROM G_WORK_ORDERS\n" +
            "           WHERE G_WORK_ORDERS.WORK_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
            "                 AND G_WORK_ORDERS.BUSINESS_UNIT =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n" +
            "                 AND G_WORK_ORDERS.WORK_ORDER = :workOrder)\n" +
            "             AS WORK_ORDER_QTY,\n" +
            "         (SELECT SUM (QTY_ACCEPTED + QTY_SCRAP)\n" +
            "            FROM IP_RECORD\n" +
            "           WHERE     OPERATION_CODE =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
            "                 AND WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
            "                 AND STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
            "                 AND STEP_ORDER_SUB =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
            "                 AND BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n" +
            "                 AND (INSP_STATUS = 'C')\n" +
            "                 AND (REINSPECT = 'F'))\n" +
            "             AS IP_COMPLETED_QTY,\n" +
            "         (SELECT COUNT (*)\n" +
            "            FROM SN_TRANS_HIST\n" +
            "           WHERE     SN_TRANS_HIST.OPERATION =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
            "                 AND SN_TRANS_HIST.WORK_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
            "                 AND SN_TRANS_HIST.STEP_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
            "                 AND SN_TRANS_HIST.STEP_ORDER_SUB =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
            "                 AND SN_TRANS_HIST.BUSINESS_UNIT =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n" +
            "                 AND (SN_TRANS_HIST.SERIALNUM IS NOT NULL)\n" +
            "                 AND (SN_TRANS_HIST.R_STATUS = 'A')\n" +
            "                 AND (SN_TRANS_HIST.DEFECTNUM <> '0'))\n" +
            "             AS PREV_FAILED_COUNT,\n" +
            "         (SELECT COUNT (*)\n" +
            "            FROM NONCONFORM\n" +
            "           WHERE     NONCONFORM.WORK_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
            "                 AND NONCONFORM.BUSINESS_UNIT =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n" +
            "                 AND NONCONFORM.OPERATION_CODE =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
            "                 AND NONCONFORM.STEP_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
            "                 AND NONCONFORM.STEP_ORDER_SUB =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
            "                 AND (    (NONCONFORM.NC_STATUS <> 'CLS')\n" +
            "                      AND (NONCONFORM.NC_STATUS <> 'VD'))\n" +
            "                 AND (NONCONFORM.MOD_LINK_FROM <> 'NC')\n" +
            "                 AND (   NONCONFORM.NCNUMBER IN\n" +
            "                             (SELECT NCNUMBER\n" +
            "                                FROM SN_TRANS_HIST\n" +
            "                               WHERE     WORK_ORDER = NONCONFORM.WORK_ORDER\n" +
            "                                     AND BUSINESS_UNIT =\n" +
            "                                             NONCONFORM.BUSINESS_UNIT\n" +
            "                                     AND OPERATION = NONCONFORM.OPERATION_CODE\n" +
            "                                     AND STEP_ORDER =\n" +
            "                                             G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
            "                                     AND STEP_ORDER_SUB =\n" +
            "                                             G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB)\n" +
            "                      OR (NONCONFORM.NCSN IN\n" +
            "                              (SELECT NCSN\n" +
            "                                 FROM SN_TRANS_HIST\n" +
            "                                WHERE     WORK_ORDER = NONCONFORM.WORK_ORDER\n" +
            "                                      AND BUSINESS_UNIT =\n" +
            "                                              NONCONFORM.BUSINESS_UNIT\n" +
            "                                      AND OPERATION = NONCONFORM.OPERATION_CODE\n" +
            "                                      AND STEP_ORDER =\n" +
            "                                              G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
            "                                      AND STEP_ORDER_SUB =\n" +
            "                                              G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB))\n" +
            "                      OR (NONCONFORM.MOD_LINK_FROM = 'SFE')\n" +
            "                      OR (NONCONFORM.MOD_LINK_FROM = 'MES')\n" +
            "                      OR (NONCONFORM.MOD_LINK_FROM = '')\n" +
            "                      OR (    (NONCONFORM.MOD_LINK_FROM = 'IP')\n" +
            "                          AND Nonconform.MOD_LINK_SN IN\n" +
            "                                  (SELECT IPSN\n" +
            "                                     FROM IP_RECORD\n" +
            "                                    WHERE     WORK_ORDER =\n" +
            "                                                  NONCONFORM.WORK_ORDER\n" +
            "                                          AND BUSINESS_UNIT =\n" +
            "                                                  NONCONFORM.BUSINESS_UNIT\n" +
            "                                          AND OPERATION_CODE =\n" +
            "                                                  NONCONFORM.OPERATION_CODE\n" +
            "                                          AND STEP_ORDER =\n" +
            "                                                  G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
            "                                          AND STEP_ORDER_SUB =\n" +
            "                                                  G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB))))\n" +
            "             AS OPEN_NC_COUNT,\n" +
            "         (SELECT COUNT (*)\n" +
            "            FROM NONCONFORM\n" +
            "           WHERE     NONCONFORM.WORK_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
            "                 AND NONCONFORM.BUSINESS_UNIT =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n" +
            "                 AND NONCONFORM.OPERATION_CODE =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
            "                 AND NONCONFORM.STEP_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
            "                 AND NONCONFORM.STEP_ORDER_SUB =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
            "                 AND (NONCONFORM.NC_STATUS = 'CLS'))\n" +
            "             AS CLOSED_NC_COUNT,\n" +
            "         (SELECT COUNT (*)\n" +
            "            FROM NONCONFORM\n" +
            "           WHERE     NONCONFORM.WORK_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
            "                 AND NONCONFORM.BUSINESS_UNIT =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n" +
            "                 AND NONCONFORM.OPERATION_CODE =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n" +
            "                 AND NONCONFORM.STEP_ORDER =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n" +
            "                 AND NONCONFORM.STEP_ORDER_SUB =\n" +
            "                         G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n" +
            "                 AND (    (NONCONFORM.NC_STATUS <> 'CLS')\n" +
            "                      AND (NONCONFORM.NC_STATUS <> 'VD'))\n" +
            "                 AND (NONCONFORM.MOD_LINK_FROM = 'NC'))\n" +
            "             AS OPEN_FAILCHAIN_NC_COUNT\n" +
            "    FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS\n" +
            "         LEFT JOIN G_OPERATION_HIST G_OPERATION_HIST\n" +
            "             ON     (G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE =\n" +
            "                         G_OPERATION_HIST.OPERATION_CODE)\n" +
            "                AND (G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION =\n" +
            "                         G_OPERATION_HIST.REVISION)\n" +
            "                AND (G_OPERATION_HIST.BUSINESS_UNIT IN (:businessUnitList))\n" +
            "   WHERE     G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN\n" +
            "                 (  SELECT MAX (STEP_SN)\n" +
            "                      FROM G_WORK_ORDER_OPERATION_STEPS\n" +
            "                     WHERE     WORK_ORDER = :workOrder " +
            "                           AND BUSINESS_UNIT = :businessUnit \n" +
            "                           AND ROUTE_REV <= :routeRev \n" +
            "                  GROUP BY GROUP_ID)\n" +
            "         AND (G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = :workOrder)\n" +
            "         AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit)\n" +
            "         AND (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A')\n" +
            "ORDER BY STEP_ORDER, STEP_ORDER_SUB";
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("routeRev", routeRev);
        List<Object[]> queryResult = query.list();
        WorkOrderOperationsListResponseDTO response = new WorkOrderOperationsListResponseDTO();
        List<WorkOrderOperationsResponseDTO> resultList = new ArrayList<>();
        for(Object[] element : queryResult){
            WorkOrderOperationsResponseDTO record =  new WorkOrderOperationsResponseDTO(element);
            resultList.add(record);
        }
        response.setWorkOrderOperationsList(resultList);
        return response;
    
    }
    
    private boolean updateGWorkOrderOperationStep(String updateField, UpdateWorkOrderOperationStepsRequestDTO request) throws SQLException{
            String sql = " UPDATE G_WORK_ORDER_OPERATION_STEPS SET WHO_MODIFIED_STEP = :modifiedBy, DATE_MODIFIED_STEP = :currentDate, \n";
            switch(updateField){
                case "OPERATION_STATUS":
                    sql = sql + "  OPERATION_STATUS = :operationStatus \n";
                    break;
                case "QTY_MFG":
                    sql = sql + "  QTY_MFG = :mfgQty \n";
                    break;
                case "QTY_AND_STATUS":
                    sql = sql + "  QTY_MFG = :mfgQty, OPERATION_STATUS = :operationStatus \n";
                    break;
                default:
                    break;
            }
                
                sql = sql + " WHERE     (WORK_ORDER = :workOrder)\n" +
                "       AND (STEP_ORDER = :stepOrder)\n" +
                "       AND (STEP_ORDER_SUB = :stepOrderSub)\n" +
                "       AND (BUSINESS_UNIT = :businessUnit)\n" +
                "       AND (R_STATUS = 'A')\n" +
                "       AND STEP_SN IN\n" +
                "               (SELECT MAX (STEP_SN)\n" +
                "                  FROM G_WORK_ORDER_OPERATION_STEPS\n" +
                "                 WHERE     WORK_ORDER = :workOrder\n" +
                "                       AND STEP_ORDER = :stepOrder\n" +
                "                       AND STEP_ORDER_SUB = :stepOrderSub\n" +
                "                       AND BUSINESS_UNIT = :businessUnit\n" +
                "                       AND ROUTE_REV <= :routeRev)";
                
        boolean success = false;
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        if(updateField.equals("OPERATION_STATUS")){
            query.setParameter("operationStatus", request.getOperationStatus());
        }
        else if(updateField.equals("QTY_MFG")){
            query.setParameter("mfgQty", request.getMfgQty());
        }
        else if(updateField.equals("QTY_AND_STATUS")){
            query.setParameter("mfgQty", request.getMfgQty());
            query.setParameter("operationStatus", request.getOperationStatus());
        }
        query.setParameter("businessUnit", request.getBusinessUnit());
        query.setParameter("workOrder", request.getWorkOrder());
        query.setParameter("stepOrder", request.getStepOrder());
        query.setParameter("stepOrderSub", request.getStepOrderSub());
        query.setParameter("routeRev", request.getRouteRev());
        query.setParameter("modifiedBy", request.getWhoModifiedStep());
        query.setParameter("currentDate", dateUtils.getCurrentDBDate());
        success = query.executeUpdate() > 0;
        return success;
    }
      
    public boolean startOperationStep(UpdateWorkOrderOperationStepsRequestDTO request) throws SQLException{
        boolean success = false;
        success = updateGWorkOrderOperationStep("OPERATION_STATUS", request);
        return success;
    }
    
    public boolean updateMfgQtyForWOCompletion(UpdateWorkOrderOperationStepsRequestDTO request) throws SQLException{
        boolean  success = false;
        success = updateGWorkOrderOperationStep("QTY_AND_STATUS", request);
        return success;
    }
    
    public boolean updateWORouteRev(String workOrder, long routeRev, String businessUnit){
        String sql = " UPDATE G_WORK_ORDERS\n" +
                        "   SET ROUTE_REV = :newRouteRev \n" +
                        " WHERE     (WORK_ORDER = :workOrder )\n" +
                        "       AND (ROUTE_REV = :routeRev)\n" +
                        "       AND (BUSINESS_UNIT = :businessUnit )\n" +
                        "       AND (R_STATUS = 'A')";
           
                
        boolean success = false;
        long newRouteRev = routeRev + 1;
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("routeRev", routeRev);
        query.setParameter("newRouteRev", newRouteRev);
        success = query.executeUpdate() > 0;
        return success;
    }

}
