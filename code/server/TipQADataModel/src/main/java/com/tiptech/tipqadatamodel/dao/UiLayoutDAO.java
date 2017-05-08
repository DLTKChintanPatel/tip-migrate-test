/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "UiLayoutDAO")
@Transactional
public class UiLayoutDAO extends BaseDAO{
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO; // Change the class name to proper table name once table is created
    
     public Object[] loadUILayout(String loginId, String screenName, String typeCode, String businessUnit){
        
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GUserSettings.class);
//        cr.add(Restrictions.eq("loginid", loginId));
//        cr.add(Restrictions.eq("module", MODULE));
////        cr.add(Restrictions.eq("version", VERSION));
//        cr.add(Restrictions.eq("specificName", specificName));
//        cr.add(Restrictions.eq("settingType", settingType));
//        cr.add(Restrictions.eq("genericName", genericName));
//        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        return null;
    }
     
     public Boolean saveOrUpdateUILayout(String loginId, String screenName, String typeCode, String businessUnit, String layoutObject){
        
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GUserSettings.class);
//        cr.add(Restrictions.eq("loginid", loginId));
//        cr.add(Restrictions.eq("module", MODULE));
////        cr.add(Restrictions.eq("version", VERSION));
//        cr.add(Restrictions.eq("specificName", specificName));
//        cr.add(Restrictions.eq("settingType", settingType));
//        cr.add(Restrictions.eq("genericName", genericName));
//        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
//        if (gUserSettings == null) {
//            gUserSettings = new GUserSettings();
//            gUserSettings.setLoginid(loginId);
//            gUserSettings.setModule(MODULE);
//            gUserSettings.setSettingType(settingType);
//            gUserSettings.setGenericName(genericName);
//            gUserSettings.setSpecificName(specificName);
//         //   gUserSettings.setVersion(VERSION);
//            // rjw: saving as hibernate, we need to convert to clob
////                Clob clob = new SerialClob(ldata.toCharArray());
////                gUserSettings.setLData(clob);
//            Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(ldata);
//
//            gUserSettings.setLData(clob);
//            session.save(gUserSettings);
//            return true;
//        } else {
//            // rjw: not sure why, but during update the version is being updated from 3 to 4, 
//            // so used executeUpdate instead to just update the 1 field
//            //   gUserSettings.setLData(lData);
//            //   session.update(gUserSettings);
//
//            StringBuilder sql = new StringBuilder(2048);
//            sql.append("UPDATE G_USER_SETTINGS ");
//            sql.append("SET L_DATA = :ldata ");
//            sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
//            SQLQuery query = session.createSQLQuery(sql.toString());
//            query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
//            // rjw: doing update via execute, needed to treat as string or 
//            //  the L_DATA was getting corrupted.
//            query.setParameter("ldata", ldata);
//            int result = query.executeUpdate();
            return true;
        }            
     
}
