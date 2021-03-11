// LINT_TAG DE2E88A8A0E2D32AF89B5DC1468AECB96DE0FC97B2CC67CCBCF15EEB1FC95659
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
    
    public FmePreventionControl getPreventionControl (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(FmePreventionControl.class);
        cr.add(Restrictions.eq("preventionControl", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        FmePreventionControl gPreventionControl = (FmePreventionControl) cr.uniqueResult();   
        return gPreventionControl;        
    }
    
    public List<FmePreventionControl> getPreventionControl(String preventionControl, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(FmePreventionControl.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(preventionControl)){
            if(preventionControl.contains("%") || preventionControl.contains("_")){
                cr.add(Restrictions.like("preventionControl", preventionControl));
            }else{
                cr.add(Restrictions.eq("preventionControl", preventionControl));
            }
        }
     
        List<FmePreventionControl> preventionControls = cr.list();
        
        return preventionControls;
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
