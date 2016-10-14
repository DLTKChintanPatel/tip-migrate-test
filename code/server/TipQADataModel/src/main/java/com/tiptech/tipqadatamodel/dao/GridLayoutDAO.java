//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import java.sql.Clob;
import javax.sql.rowset.serial.SerialClob;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GridLayoutDAO")
@Transactional
public class GridLayoutDAO extends BaseDAO{
    final String SETTING_TYPE = "4";
    final long VERSION = 3L;
    final String SPECIFIC_NAME = "DX_DATAGRID_STATE";
    final String MODULE = "WEB";
    
    public GUserSettings getGUserSettings(String loginId, String moduleId, String screenName){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
        cr.add(Restrictions.eq("settingType", SETTING_TYPE));
        cr.add(Restrictions.eq("genericName", screenName));
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        return gUserSettings;
    }
    
    public boolean updateGUserSettings(String loginId, String moduleId, String screenName, String ldata){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
        cr.add(Restrictions.eq("settingType", SETTING_TYPE));
        cr.add(Restrictions.eq("genericName", screenName));
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        try {
            if (gUserSettings == null) {
                gUserSettings = new GUserSettings();
                gUserSettings.setLoginid(loginId);
                gUserSettings.setModule(MODULE);
                gUserSettings.setSettingType(SETTING_TYPE);
                gUserSettings.setGenericName(screenName);
                gUserSettings.setSpecificName(SPECIFIC_NAME);
                gUserSettings.setVersion(VERSION);
                // rjw: saving as hibernate, we need to convert to clob
//                Clob clob = new SerialClob(ldata.toCharArray());
//                gUserSettings.setLData(clob);
                Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(ldata);
                
                gUserSettings.setLData(clob);
                session.save(gUserSettings);
                return true;
            } else {
                // rjw: not sure why, but during update the version is being updated from 3 to 4, 
                // so used executeUpdate instead to just update the 1 field
                //   gUserSettings.setLData(lData);
                //   session.update(gUserSettings);
        
                StringBuilder sql = new StringBuilder(2048);
                sql.append("UPDATE G_USER_SETTINGS ");
                sql.append("SET L_DATA = :ldata ");
                sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
                SQLQuery query = session.createSQLQuery(sql.toString());
                query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
                // rjw: doing update via execute, needed to treat as string or 
                //  the L_DATA was getting corrupted.
                query.setParameter("ldata", ldata);
                int result = query.executeUpdate();
                return result > 0;
            }            
        } catch (Exception e) {
            return false;
        }
    }
}
