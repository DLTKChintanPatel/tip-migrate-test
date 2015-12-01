//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import java.sql.Clob;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class GridLayoutDAO extends BaseDAO{
    
    public GUserSettings getGUserSettings(String loginId, String moduleId, String screenName){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginId", loginId));
        cr.add(Restrictions.eq("module", moduleId));
        cr.add(Restrictions.eq("version", 3));
        cr.add(Restrictions.eq("specificName", "DX_GRID_SETTINGS"));
        cr.add(Restrictions.eq("settingType", 4));
        cr.add(Restrictions.eq("genericName", screenName));
        String str = cr.toString();
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        return gUserSettings;
    }
    
    public boolean updateGUserSettings(String loginId, String moduleId, String screenName, Clob lData){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        cr.add(Restrictions.eq("loginId", loginId));
        cr.add(Restrictions.eq("module", moduleId));
        cr.add(Restrictions.eq("version", 3));
        cr.add(Restrictions.eq("specificName", "DX_GRID_SETTINGS"));
        cr.add(Restrictions.eq("settingType", 4));
        cr.add(Restrictions.eq("genericName", screenName));
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        //Update the lData:
        gUserSettings.setLData(lData);
        try {
            session.save(gUserSettings);
            tx.commit();
            return true;
        } catch (Exception e) {
            tx.rollback();
            session.close();
            return false;
        }
    }
}
