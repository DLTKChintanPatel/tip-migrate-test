// LINT_TAG 2A778B54807D3F8A4CE7D75A1DC016193FE176353A580F5C1B4DD7ABEC3440E4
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
    
    public FmeFailureMode getFailureMode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(FmeFailureMode.class);
        cr.add(Restrictions.eq("failureMode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        FmeFailureMode gFailureMode = (FmeFailureMode) cr.uniqueResult();   
        return gFailureMode;        
    }
    
    public List<FmeFailureMode> getFailureMode(String failureMode, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(FmeFailureMode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(failureMode)){
            if(failureMode.contains("%") || failureMode.contains("_")){
                cr.add(Restrictions.like("failureMode", failureMode));
            }else{
                cr.add(Restrictions.eq("failureMode", failureMode));
            }
        }
     
        List<FmeFailureMode> failureModes = cr.list();
        
        return failureModes;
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
