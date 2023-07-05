// LINT_TAG CBCBD43B095C2D1B8B6B25BCC44AF9EEF3EAE169A349E5E6C1AAB2E064FCB62C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmePreventionControl;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author tab
 */
@Repository(value = "FmePreventionControlDAO")
@Transactional
public class FmePreventionControlDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public FmePreventionControl getPreventionControl (long fmePreventionControlPk){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmePreventionControlPk", fmePreventionControlPk));
        return querySingle(FmePreventionControl.class, conditions);
    }
    
    public List<FmePreventionControl> getPreventionControl(String preventionControl, String RStatus, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }
        if(!StringHelper.isNullorEmpty(preventionControl)){
            if(preventionControl.contains("%") || preventionControl.contains("_")){
                conditions.add(new QueryCondition(ConditionType.ILIKE, "preventionControl", preventionControl));
            }else{
                conditions.add(new QueryCondition(ConditionType.IEQ, "preventionControl", preventionControl));
            }
        }
        return queryList(FmePreventionControl.class, conditions);
    } 
    
    public void updateSavePreventionControl(FmePreventionControl preventionControl, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                preventionControl.setRStatus("A");
                session.save(preventionControl);
            }
            else{
                session.update(preventionControl);
            }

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
    
}
