//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.sql.Clob;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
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
    final String GLOBAL_SETTING_TYPE = "7";
    final long VERSION = 3L;
    final String SPECIFIC_NAME = "DX_DATAGRID_STATE";
    final String MODULE = "WEB";
    final String SPLITTER_SPECIFIC_NAME = "TIP_SPLITTER_STATE";
    
    public GUserSettings getGUserSettings(String loginId, String screenName, String configName){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
        //NJP: Droped SETTING_TYPE from the criteria since it can be either 4 or 7
        cr.add(Restrictions.eq("genericName", screenName));
        if(!StringHelper.isNullorEmpty(configName)){
            cr.add(Restrictions.eq("SData", configName));
        }else{
            cr.add(Restrictions.isNull("SData"));
        }
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        return gUserSettings;
    }
    
    public GUserSettings getGUserSplitterSettings(String loginId, String screenName, String configName){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", SPLITTER_SPECIFIC_NAME));
        //NJP: Droped SETTING_TYPE from the criteria since it can be either 4 or 7
        cr.add(Restrictions.eq("genericName", screenName));
        if(!StringHelper.isNullorEmpty(configName)){
            cr.add(Restrictions.eq("SData", configName));
        }else{
            cr.add(Restrictions.isNull("SData"));
        }
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        return gUserSettings;
    }
    
    public boolean updateGUserSplitterSettings(String loginId, String screenName, String configName, String ldata, boolean isPublic){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", SPLITTER_SPECIFIC_NAME));
        //NJP: Droped SETTING_TYPE from the criteria since it can be either 4 or 7
//        cr.add(Restrictions.eq("settingType", SETTING_TYPE));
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
                gUserSettings.setModule(MODULE);
                gUserSettings.setSettingType(!isPublic? SETTING_TYPE : GLOBAL_SETTING_TYPE);
                gUserSettings.setGenericName(screenName);
                gUserSettings.setSpecificName(SPLITTER_SPECIFIC_NAME);
                gUserSettings.setSData(configName);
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
                sql.append(",SETTING_TYPE = :settingType ");
                sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
                SQLQuery query = session.createSQLQuery(sql.toString());
                query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
                query.setParameter("settingType", !isPublic? SETTING_TYPE : GLOBAL_SETTING_TYPE);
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
    
    public boolean updateGUserSettings(String loginId, String screenName, String configName, String ldata, boolean isPublic){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
        //NJP: Droped SETTING_TYPE from the criteria since it can be either 4 or 7
//        cr.add(Restrictions.eq("settingType", SETTING_TYPE));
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
                gUserSettings.setModule(MODULE);
                gUserSettings.setSettingType(!isPublic? SETTING_TYPE : GLOBAL_SETTING_TYPE);
                gUserSettings.setGenericName(screenName);
                gUserSettings.setSpecificName(SPECIFIC_NAME);
                gUserSettings.setSData(configName);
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
                sql.append(",SETTING_TYPE = :settingType ");
                sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
                SQLQuery query = session.createSQLQuery(sql.toString());
                query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
                query.setParameter("settingType", !isPublic? SETTING_TYPE : GLOBAL_SETTING_TYPE);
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
    
    public List<GUserSettings> getPrivateGridConfigs(String loginId, String screenName){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GUserSettings.class);
        if(!StringHelper.isNullorEmpty(loginId)){
            cr.add(Restrictions.eq("loginid", loginId));
        }
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("version", VERSION));
        cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
        cr.add(Restrictions.eq("settingType", SETTING_TYPE));
        cr.add(Restrictions.eq("genericName", screenName));
        cr.add(Restrictions.isNotNull("SData"));
      
        List<GUserSettings> gUserSettings = cr.list();
        return gUserSettings;
    }
    
   public GUserSettings getPublicGridConfig(Long securityGroup, String screenName){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("SELECT US.* from G_USER_SETTINGS US, G_USER_SETTINGS_TO_SECURITY USTS\n" +
                "WHERE \n" +
                "USTS.AC_SECURITY_GROUP_PK = :SECURITY_GROUP AND\n" +
                "USTS.G_USER_SETTINGS_PK = US.G_USER_SETTINGS_PK AND\n" +
                "US.MODULE = :MODULE AND\n" +
                "US.SETTING_TYPE = :GLOBAL_SETTING_TYPE AND\n" +
                "US.GENERIC_NAME = :SCREEN_NAME AND\n" +
                "US.SPECIFIC_NAME = :SPECIFIC_NAME AND\n" +
                "US.VERSION = :VERSION");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GUserSettings.class);
        query.setParameter("MODULE", MODULE);
        query.setParameter("SECURITY_GROUP", securityGroup);
        query.setParameter("GLOBAL_SETTING_TYPE", GLOBAL_SETTING_TYPE);
        query.setParameter("SCREEN_NAME", screenName);
        query.setParameter("SPECIFIC_NAME", SPECIFIC_NAME);
        query.setParameter("VERSION", VERSION);
        List<GUserSettings> publicGridConfigs = query.list();
        return publicGridConfigs.size() > 0? publicGridConfigs.get(0) : null;
    }
    
    public List<GUserSettings> getPublicGridConfigs(List<Long> securityGroups, String screenName){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("SELECT * FROM G_USER_SETTINGS WHERE G_USER_SETTINGS_PK IN ( ");
        sb.append("SELECT DISTINCT US.G_USER_SETTINGS_PK FROM G_USER_SETTINGS US, G_USER_SETTINGS_TO_SECURITY USTS\n" +
                "WHERE \n" +
                "USTS.AC_SECURITY_GROUP_PK IN (:SECURITY_GROUPS) AND\n" +
                "USTS.G_USER_SETTINGS_PK = US.G_USER_SETTINGS_PK AND\n" +
                "US.MODULE = :MODULE AND\n" +
                "US.SETTING_TYPE = :GLOBAL_SETTING_TYPE AND\n" +
                "US.GENERIC_NAME = :SCREEN_NAME AND\n" +
                "US.SPECIFIC_NAME = :SPECIFIC_NAME AND\n" +
                "US.VERSION = :VERSION \n");
        sb.append(" )");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GUserSettings.class);
        query.setParameter("MODULE", MODULE);
        query.setParameterList("SECURITY_GROUPS", securityGroups);
        query.setParameter("GLOBAL_SETTING_TYPE", GLOBAL_SETTING_TYPE);
        query.setParameter("SCREEN_NAME", screenName);
        query.setParameter("SPECIFIC_NAME", SPECIFIC_NAME);
        query.setParameter("VERSION", VERSION);
        List<GUserSettings> publicGridConfigs = query.list();
        return publicGridConfigs;
    }
    
    public List<String> getUserSettingsToSecGrpRel(Long gUserSettingsPk){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("select SG.SECURITY_GROUP from AC_SECURITY_GROUP SG, G_USER_SETTINGS_TO_SECURITY USTS\n" +
                "where\n" +
                "SG.AC_SECURITY_GROUP_PK = USTS.AC_SECURITY_GROUP_PK AND\n" +
                "USTS.G_USER_SETTINGS_PK = :G_USER_SETTINGS_PK");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("G_USER_SETTINGS_PK", gUserSettingsPk);
        List<Object[]> queryResponse = query.list();
        List<String> securityGroups = new ArrayList<>();
        for (Object o : queryResponse) {
            securityGroups.add((String) o);
        }
        return securityGroups;
    }
    
    public HashMap getUserSettingsToSecGrpRelMap(Long gUserSettingsPk){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("select USTS.AC_SECURITY_GROUP_PK, SG.SECURITY_GROUP from AC_SECURITY_GROUP SG, G_USER_SETTINGS_TO_SECURITY USTS\n" +
                "where\n" +
                "SG.AC_SECURITY_GROUP_PK = USTS.AC_SECURITY_GROUP_PK AND\n" +
                "USTS.G_USER_SETTINGS_PK = :G_USER_SETTINGS_PK");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("G_USER_SETTINGS_PK", gUserSettingsPk);
        List<Object[]> queryResponse = query.list();
        HashMap<Long, String> map = new HashMap<>();
        for (Object[] o : queryResponse) {
            map.put(((BigDecimal) o[0]).longValueExact(), (String) o[1]);
        }
        return map;
    }
    
    public Boolean deleteGridConfig(Long gUserSettingsPk){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_USER_SETTINGS\n" +
                    "WHERE G_USER_SETTINGS_PK= :G_USER_SETTINGS_PK");     
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("G_USER_SETTINGS_PK", gUserSettingsPk);
        query.executeUpdate();
        return true;
    }
    
    public Boolean deleteGridConfigRel(Long gUserSettingsPk, Long acSecurityGroupPk){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_USER_SETTINGS_TO_SECURITY\n" +
                    "WHERE G_USER_SETTINGS_PK= :G_USER_SETTINGS_PK \n");
        if(acSecurityGroupPk != null){
            sb.append("AND AC_SECURITY_GROUP_PK= :AC_SECURITY_GROUP_PK");
        }
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("G_USER_SETTINGS_PK", gUserSettingsPk);
        if(acSecurityGroupPk != null){
            query.setParameter("AC_SECURITY_GROUP_PK", acSecurityGroupPk);
        }
        query.executeUpdate();
        return true;
    }
    
    public Boolean createPublicConfigRel(Long gUserSettingsPk, Long acSecurityGroupPk){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(2000);
        sb.append("INSERT INTO G_USER_SETTINGS_TO_SECURITY (G_USER_SETTINGS_PK, AC_SECURITY_GROUP_PK) \n" +
                    "VALUES (:G_USER_SETTINGS_PK, :AC_SECURITY_GROUP_PK)");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("G_USER_SETTINGS_PK", gUserSettingsPk);
        query.setParameter("AC_SECURITY_GROUP_PK", acSecurityGroupPk);
        query.executeUpdate();
        return true;
    }
    
    public Boolean deletePublicConfigRel(Long gUserSettingsPk, Long acSecurityGroupPk){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_USER_SETTINGS_TO_SECURITY WHERE \n" +
                    "G_USER_SETTINGS_PK = :G_USER_SETTINGS_PK AND \n" +
                    "AC_SECURITY_GROUP_PK = :AC_SECURITY_GROUP_PK");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("G_USER_SETTINGS_PK", gUserSettingsPk);
        query.setParameter("AC_SECURITY_GROUP_PK", acSecurityGroupPk);
        query.executeUpdate();
        return true;
    }
    
}
