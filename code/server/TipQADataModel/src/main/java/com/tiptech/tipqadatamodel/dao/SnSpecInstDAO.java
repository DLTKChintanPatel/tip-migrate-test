package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Order;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class SnSpecInstDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    public List<SnSpecInstructions> getSpecInstructions(String workOrder, String substWorkOrder, String partNumber, String substPartNumber, String operationCode, String partRev, String substPartRev, Long stepOrder, Long subStepOrder, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnSpecInstructions.class);
        cr.add(Restrictions.eq("OPERATION_CODE", operationCode));
        cr.add(Restrictions.in("PART_NUMBER", new String[]{partNumber, substPartNumber}));
        cr.add(Restrictions.in("WORK_ORDER", new String[]{workOrder, substWorkOrder}));
        cr.add(Restrictions.eq("BUSINESS_UNIT", businessUnit));
        cr.add(Restrictions.in("PART_REVISION", new String[]{partRev, substPartRev}));
        if (stepOrder != null) {
          cr.add(Restrictions.eq("STEP_ORDER", stepOrder));
        }
        if (subStepOrder != null) {
          cr.add(Restrictions.eq("STEP_ORDER_SUB", subStepOrder));
        }
        cr.addOrder(Order.asc("SPEC_INST_ORDER"));
        return cr.list();
    }
}