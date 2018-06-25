package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Order;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "SnSpecInstDAO" )
@Transactional
public class SnSpecInstDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    public List<SnSpecInstructions> getSpecInstructions(String workOrder, String substWorkOrder, String partNumber, String substPartNumber, String operationCode, String partRev, String substPartRev, Long stepOrder, Long subStepOrder, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnSpecInstructions.class);
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.in("partNumber", new String[]{partNumber, substPartNumber}));
        cr.add(Restrictions.in("workOrder", new String[]{workOrder, substWorkOrder}));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.in("partRevision", new String[]{partRev, substPartRev}));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.or(
                Restrictions.isNull("stepOrder"),
                Restrictions.eq("stepOrder", stepOrder)
            ));
        cr.add(Restrictions.or(
                Restrictions.isNull("stepOrderSub"),
                Restrictions.eq("stepOrderSub", subStepOrder)
            ));
        cr.addOrder(Order.asc("specInstOrder"));
        return cr.list();
    }
}