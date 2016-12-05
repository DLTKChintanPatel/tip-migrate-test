package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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

    public Integer getGWorkOrderOperationStep(String workOrder, String operationCode, String stepOrder, String stepOrderSub, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
    }
}
