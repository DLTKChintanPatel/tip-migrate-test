// LINT_TAG CF168CBE06271C9F2A847A975D56D45D6D73C74F0E9FD57F94E78EBDFB0398EB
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
    
    public FmeDetectionControl getDetectionControl (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(FmeDetectionControl.class);
        cr.add(Restrictions.eq("detectionControl", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        FmeDetectionControl gDetectionControl = (FmeDetectionControl) cr.uniqueResult();   
        return gDetectionControl;        
    }
    
    public List<FmeDetectionControl> getDetectionControl(String detectionControl, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(FmeDetectionControl.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(detectionControl)){
            if(detectionControl.contains("%") || detectionControl.contains("_")){
                cr.add(Restrictions.like("detectionControl", detectionControl));
            }else{
                cr.add(Restrictions.eq("detectionControl", detectionControl));
            }
        }
     
        List<FmeDetectionControl> detectionControls = cr.list();
        
        return detectionControls;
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
