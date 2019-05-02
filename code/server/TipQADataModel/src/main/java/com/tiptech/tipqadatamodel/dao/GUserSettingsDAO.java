package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.MRUResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.ScrollMode;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GUserSettingsDAO")
@Transactional
public class GUserSettingsDAO extends BaseDAO{
    
    public GUserSettings getGUserSettings(String loginId, String settingType, String genericName, String specificName){
        final String MODULE = "WEB";
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
//        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", specificName));
        cr.add(Restrictions.eq("settingType", settingType));
        cr.add(Restrictions.eq("genericName", genericName));
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        return gUserSettings;
    }
    
    public GUserSettings getGlobalGUserSettings(String settingType, String genericName, String specificName){
        final String MODULE = "WEB";
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("specificName", specificName));
        cr.add(Restrictions.eq("settingType", settingType));
        cr.add(Restrictions.eq("genericName", genericName));
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        return gUserSettings;
    }
    
    public boolean updateGUserSettings(String loginId, String settingType, String genericName, String specificName, String ldata){
        String MODULE = "WEB";
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        //No need to query by login id for Global settings
        if(!settingType.equals("7")){
            cr.add(Restrictions.eq("loginid", loginId));
        }
        cr.add(Restrictions.eq("module", MODULE));
//        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", specificName));
        cr.add(Restrictions.eq("settingType", settingType));
        cr.add(Restrictions.eq("genericName", genericName));
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        if (gUserSettings == null) {
            gUserSettings = new GUserSettings();
            gUserSettings.setLoginid(loginId);
            gUserSettings.setModule(MODULE);
            gUserSettings.setSettingType(settingType);
            gUserSettings.setGenericName(genericName);
            gUserSettings.setSpecificName(specificName);
         //   gUserSettings.setVersion(VERSION);
            // rjw: saving as hibernate, we need to convert to clob
//                Clob clob = new SerialClob(ldata.toCharArray());
//                gUserSettings.setLData(clob);
            Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(ldata);

            gUserSettings.setLData(clob);
            session.save(gUserSettings);
            return true;
        } else {
            // rjw: not sure why, but during updateRelation the version is being updated from 3 to 4,
            // so used executeUpdate instead to just updateRelation the 1 field
            //   gUserSettings.setLData(lData);
            //   session.updateRelation(gUserSettings);

            StringBuilder sql = new StringBuilder(2048);
            sql.append("UPDATE G_USER_SETTINGS ");
            sql.append("SET L_DATA = :ldata ");
            sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
            // rjw: doing updateRelation via execute, needed to treat as string or
            //  the L_DATA was getting corrupted.
            query.setParameter("ldata", ldata);
            int result = query.executeUpdate();
            return result > 0;
        }            
    }
    
    /**
     *
     * Fetches all pre-built queries from G_USER_SETTINGS table for the given login id and criteria.
     * 
     * @param loginId
     * @param settingType
     * @param genericName
     * @param specificName
     * @return 
     */
    public List<GUserSettings> getAllGUserSettings(String loginId, String settingType, String genericName, String specificName){
        final String MODULE = "WEB";
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("specificName", specificName));
        cr.add(Restrictions.eq("settingType", settingType));
        cr.add(Restrictions.eq("genericName", genericName));
        return (List<GUserSettings>)cr.list();        
    }
    
    public GUserSettings getGUserSplitterSettings(String loginId, String screenName, String configName, String moduleId){
        long Version = 3L;
        String SplitterSpecificName = "TIP_SPLITTER_STATE";
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", moduleId));
        cr.add(Restrictions.eq("version", Version));
        cr.add(Restrictions.eq("specificName", SplitterSpecificName));
        cr.add(Restrictions.eq("genericName", screenName));
        if(!StringHelper.isNullorEmpty(configName)){
            cr.add(Restrictions.eq("SData", configName));
        }else{
            cr.add(Restrictions.isNull("SData"));
        }
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        return gUserSettings;
    }
    
    public boolean updateGUserSplitterSettings(String loginId, String screenName, String configName, String ldata, String moduleId){
        long Version = 3L;
        String SplitterSpecificName = "TIP_SPLITTER_STATE";
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", moduleId));
        cr.add(Restrictions.eq("version", Version));
        cr.add(Restrictions.eq("specificName", SplitterSpecificName));
        cr.add(Restrictions.eq("genericName", screenName));
        if(!StringHelper.isNullorEmpty(configName)){
            cr.add(Restrictions.eq("SData", configName));
        }else{
            cr.add(Restrictions.isNull("SData"));
        }
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        try {
            if (gUserSettings == null) {
                gUserSettings = new GUserSettings();
                gUserSettings.setLoginid(loginId);
                gUserSettings.setModule(moduleId);
                gUserSettings.setSettingType("4");
                gUserSettings.setGenericName(screenName);
                gUserSettings.setSpecificName(SplitterSpecificName);
                gUserSettings.setSData(configName);
                gUserSettings.setVersion(Version);
                Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(ldata);
                gUserSettings.setLData(clob);
                session.save(gUserSettings);
                return true;
            } else {
                // rjw: not sure why, but during updateRelation the version is being updated from 3 to 4,
                // so used executeUpdate instead to just updateRelation the 1 field
                //   gUserSettings.setLData(lData);
                //   session.updateRelation(gUserSettings);
        
                StringBuilder sql = new StringBuilder(2048);
                sql.append("UPDATE G_USER_SETTINGS ");
                sql.append("SET L_DATA = :ldata ");
                sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
                SQLQuery query = session.createSQLQuery(sql.toString());
                query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
                // rjw: doing updateRelation via execute, needed to treat as string or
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
