// LINT_TAG D5BEEC267F213607A760B3330477EDC4EEFBB965A39E86412293BFEAFD0B7935
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUiLayout;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Clob;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "UiLayoutDAO")
@Transactional
public class UiLayoutDAO extends BaseDAO{
    
//    @Autowired
//    private BusinessUnitDAO businessUnitDAO; // Change the class name to proper table name once table is created

    public GUiLayout loadUILayout(String loginId, String screenName, String typeCode, long typeRev, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return loadUILayout(session, loginId, screenName, typeCode, typeRev, businessUnit);
    }
    
    public GUiLayout loadUILayout(Session session, String loginId, String screenName, String typeCode, long typeRev, String businessUnit){

        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GUiLayout.class);
        Projection proj = Projections.max("typeRev");
        maxRevisionQuery.add(Restrictions.eq("screenName", screenName));
        maxRevisionQuery.add(Restrictions.eq("typeCode", typeCode));
        maxRevisionQuery.add(Restrictions.le("typeRev", typeRev));
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GUiLayout.class);
        cr.add(Restrictions.eq("screenName", screenName));
        cr.add(Restrictions.eq("typeCode", typeCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("typeRev", maxRevisionQuery));
        GUiLayout gUILayout = (GUiLayout) cr.uniqueResult();
        return gUILayout;
    }
     
    public Boolean saveOrUpdateUILayout(String loginId, String screenName, String typeCode, long typeRev, String businessUnit, String layoutObject) {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateUILayout(session, loginId, screenName, typeCode, typeRev, businessUnit, layoutObject);
    }
    
    public Boolean saveOrUpdateUILayout(Session session, String loginId, String screenName, String typeCode, long typeRev, String businessUnit, String layoutObject){
        
        Criteria cr = session.createCriteria(GUiLayout.class);
        cr.add(Restrictions.eq("screenName", screenName));
        cr.add(Restrictions.eq("typeCode", typeCode));
        cr.add(Restrictions.eq("typeRev", typeRev));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GUiLayout gUILayout = (GUiLayout)cr.uniqueResult();
        if (gUILayout == null) {
            gUILayout = new GUiLayout();
            gUILayout.setScreenName(screenName);
            gUILayout.setTypeCode(typeCode);
            gUILayout.setTypeRev(typeRev);
            gUILayout.setBusinessUnit(businessUnit);
            // rjw: saving as hibernate, we need to convert to clob
//                Clob clob = new SerialClob(layoutObject.toCharArray());
//                gUILayout.setLayout(clob);
            Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(layoutObject);

            gUILayout.setLayout(clob);
            session.save(gUILayout);
            return true;
        } else {
            // rjw: not sure why, but during updateRelation the version is being updated from 3 to 4,
            // so used executeUpdate instead to just updateRelation the 1 field
            //   gUserSettings.setLData(lData);
            //   session.updateRelation(gUserSettings);

            StringBuilder sql = new StringBuilder(2048);
            sql.append("UPDATE G_UI_LAYOUT ");
            sql.append("SET LAYOUT = :layoutObject ");
            sql.append("WHERE SCREEN_NAME = :screenName AND TYPE_CODE = :typeCode AND TYPE_REV = :typeRev AND BUSINESS_UNIT = :businessUnit ");
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("screenName", gUILayout.getScreenName());
            query.setParameter("typeCode", gUILayout.getTypeCode());
            query.setParameter("typeRev", gUILayout.getTypeRev());
            query.setParameter("businessUnit", gUILayout.getBusinessUnit());
            // rjw: doing updateRelation via execute, needed to treat as string or
            //  the L_DATA was getting corrupted.
            query.setParameter("layoutObject", layoutObject);
            int result = query.executeUpdate();
            if(result > 0){
                return true;
            }
            else{
                return false;
            }
        }            
     }

    public List<GUiLayout> getUILayoutList(String typeCode, Long typeRev, List<String> screenNames, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
        sql.append(" FROM \n");
        sql.append(" 	G_UI_LAYOUT a \n");
        sql.append(" WHERE \n");
        sql.append(" 	a.TYPE_CODE = :typeCode \n");
        sql.append(" 	AND a.TYPE_REV <= :typeRev \n");
        sql.append("    AND a.SCREEN_NAME IN :screenNames \n");
        sql.append(" 	AND a.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND a.TYPE_REV = ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		MAX(b.TYPE_REV) \n");
        sql.append(" 	FROM \n");
        sql.append(" 		G_UI_LAYOUT b \n");
        sql.append(" 	WHERE \n");
        sql.append(" 		b.TYPE_CODE = a.TYPE_CODE \n");
        sql.append(" 		AND b.SCREEN_NAME = a.SCREEN_NAME \n");
        sql.append(" 		AND b.BUSINESS_UNIT = a.BUSINESS_UNIT ) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("typeCode", typeCode);
        query.setParameter("typeRev", typeRev);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("screenNames", screenNames);

        List<Object[]> list = query.list();
        List<GUiLayout> resp = new ArrayList<>();
        for (Object[] obj : list) {
            GUiLayout gUiLayout = new GUiLayout(session, obj);
            resp.add(gUiLayout);
        }
        return resp;
    }
}
