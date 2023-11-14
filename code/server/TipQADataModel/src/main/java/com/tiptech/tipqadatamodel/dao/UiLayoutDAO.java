// LINT_TAG C005CE32BE31BB558519BFE2961A806EA31C37A793AE1F951B8AEAAC4F30B649
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUiLayout;
import org.hibernate.Criteria;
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
        StringBuilder sql = new StringBuilder();
        sql.append( " SELECT SCREEN_NAME, TYPE_CODE, BUSINESS_UNIT, LAYOUT, TYPE_REV " );
        sql.append( " FROM G_UI_LAYOUT " );
        sql.append( " WHERE SCREEN_NAME = :screenName" );
        sql.append( " AND TYPE_CODE = :typeCode" );
        sql.append( " AND BUSINESS_UNIT = :businessUnit" );
        sql.append( " AND TYPE_REV = ( SELECT MAX(TYPE_REV) " );
        sql.append( " FROM G_UI_LAYOUT " );
        sql.append( " WHERE SCREEN_NAME = :screenName" );
        sql.append( " AND TYPE_CODE = :typeCode" );
        sql.append( " AND BUSINESS_UNIT = :businessUnit " );
        sql.append( " AND TYPE_REV <= :typeRev )" );

        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter("screenName", screenName);
        query.setParameter("typeCode", typeCode);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("typeRev", typeRev);
        Object[] result = (Object[]) query.uniqueResult();
        GUiLayout gUILayout = null;
        if(result != null){
             gUILayout = new GUiLayout(session, result);
        }
        logger.error("TWJ-8760: End of loadUILayout ");
        return gUILayout;
    }
     
    public Boolean saveOrUpdateUILayout(String loginId, String screenName, String typeCode, long typeRev, String businessUnit, String layoutObject) {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateUILayout(session, loginId, screenName, typeCode, typeRev, businessUnit, layoutObject);
    }
    
    public Boolean saveOrUpdateUILayout(Session session, String loginId, String screenName, String typeCode, long typeRev, String businessUnit, String layoutObject){

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"screenName", screenName, "gUiLayoutId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"typeCode", typeCode, "gUiLayoutId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"typeRev", typeRev, "gUiLayoutId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit, "gUiLayoutId"));
        GUiLayout gUILayout = querySingle(session, GUiLayout.class, conditions);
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
            NativeQuery query = session.createNativeQuery(sql.toString());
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
        query.addEntity(GUiLayout.class);
        query.setParameter("typeCode", typeCode);
        query.setParameter("typeRev", typeRev);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("screenNames", screenNames);
        List<GUiLayout> list = query.list();
        return list;
    }
}
