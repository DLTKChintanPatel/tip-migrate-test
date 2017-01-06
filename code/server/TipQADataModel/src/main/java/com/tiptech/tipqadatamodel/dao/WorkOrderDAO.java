package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class WorkOrderDAO extends BaseDAO {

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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWorkOrderOperationSteps.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("routeRev", routeRev));
        List <GWorkOrderOperationSteps> gWorkOrderOperationStepsList = cr.list();
        return gWorkOrderOperationStepsList;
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

}
