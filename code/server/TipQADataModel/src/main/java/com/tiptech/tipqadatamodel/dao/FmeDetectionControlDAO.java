// LINT_TAG 46D286CFD26BD806639B54A44CD938F7E17FEB2F5E3EA0F539026B9468A08A26
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeDetectionControl;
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
@Repository(value = "FmeDetectionControlDAO")
@Transactional
public class FmeDetectionControlDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public FmeDetectionControl getDetectionControl (long fmeDetectionControlPk){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "fmeDetectionControlPk", fmeDetectionControlPk));

        return querySingle(FmeDetectionControl.class, conditions);
    }
    
    public List<FmeDetectionControl> getDetectionControl(String detectionControl, String RStatus, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }

        if(!StringHelper.isNullorEmpty(detectionControl)){
            if(detectionControl.contains("%") || detectionControl.contains("_")){
                conditions.add(new QueryCondition(ConditionType.ILIKE, "detectionControl", detectionControl));
            }else{
                conditions.add(new QueryCondition(ConditionType.IEQ, "detectionControl", detectionControl));
            }
        }

        return queryList(FmeDetectionControl.class, conditions);
    } 
    
    public void updateSaveDetectionControl(FmeDetectionControl detectionControl, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                detectionControl.setRStatus("A");
                session.save(detectionControl);
            }
            else{
                session.update(detectionControl);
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
