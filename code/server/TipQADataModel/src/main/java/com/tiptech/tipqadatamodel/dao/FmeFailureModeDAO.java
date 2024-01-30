// LINT_TAG D3FF826A72F7A706F8F3D837440179877282009FA84F22C50E0D4E36B678035A
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeFailureMode;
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
@Repository(value = "FmeFailureModeDAO")
@Transactional
public class FmeFailureModeDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public FmeFailureMode getFailureMode (long fmeFailureModePk){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeFailureModePk", fmeFailureModePk));
        return querySingle(FmeFailureMode.class, conditions);
    }
    
    public List<FmeFailureMode> getFailureMode(String failureMode, String RStatus, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }
        if(!StringHelper.isNullorEmpty(failureMode)){
            if(failureMode.contains("%") || failureMode.contains("_")){
                conditions.add(new QueryCondition(ConditionType.ILIKE, "failureMode", failureMode));
            }else{
                conditions.add(new QueryCondition(ConditionType.IEQ, "failureMode", failureMode));
            }
        }

        return queryList(FmeFailureMode.class, conditions);
    }

    public void updateSaveFailureMode(FmeFailureMode failureMode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                failureMode.setRStatus("A");
                session.save(failureMode);
            }
            else{
                session.update(failureMode);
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
