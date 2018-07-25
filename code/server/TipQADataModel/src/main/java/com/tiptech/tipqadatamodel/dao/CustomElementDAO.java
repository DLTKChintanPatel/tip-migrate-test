// LINT_TAG 92C7DBDAA3264902F46F200A16509447F546C6BCE36594FB7F69F364AC0932B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiElementsData;
import com.tiptech.tipqadatamodel.domain.GUiLayout;
import java.sql.Clob;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "CustomElementDAO")
@Transactional
public class CustomElementDAO extends BaseDAO {
    
    public List<GUiCustomRecords> getAllCustomRecord(long moduleFk, long moduleRev) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUiCustomRecords.class);
        cr.add(Restrictions.eq("moduleFk", moduleFk));
        cr.add(Restrictions.le("moduleRev", moduleRev));
        List<GUiCustomRecords> result = cr.list();
        return result;
    }
    
    public GUiElementsData getAlreadySavedData(long moduleFk, long moduleSn) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GUiElementsData.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("GUiElementsFk", moduleFk));
        maxRevisionQuery.add(Restrictions.le("moduleSn", moduleSn));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GUiElementsData.class);
        cr.add(Restrictions.eq("GUiElementsFk", moduleFk));
        cr.add(Restrictions.eq("moduleSn", moduleSn));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        GUiElementsData result = (GUiElementsData) cr.uniqueResult();
        return result;
    }
    
    public List<GUiElementsData> getSavedDataBySn(long moduleSn, List<Long> gUiElementsFkList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM G_UI_ELEMENTS_DATA A\n" +
                        "LEFT JOIN G_UI_ELEMENTS_DATA B\n" +
                        "ON A.G_UI_ELEMENTS_FK   = B.G_UI_ELEMENTS_FK\n" +
                        "AND A.MODULE_SN         = B.MODULE_SN\n" +
                        "AND A.REVISION          < B.REVISION\n" +
                        "WHERE B.REVISION       IS NULL\n" +
                        "AND A.G_UI_ELEMENTS_FK IN (:gUiElementsFkList)\n" +
                        "AND A.MODULE_SN = :moduleSn");
            
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiElementsData.class);
        query.setParameter("moduleSn", moduleSn);
        query.setParameterList("gUiElementsFkList", gUiElementsFkList);
        List<GUiElementsData> result = query.list();
        return result;
    }
    
    public GUiCustomRecords getMaxVersionedCustomRecord(long moduleFk, long moduleRev) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GUiCustomRecords.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("moduleFk", moduleFk));
        maxRevisionQuery.add(Restrictions.le("moduleRev", moduleRev));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GUiCustomRecords.class);
        cr.add(Restrictions.eq("moduleFk", moduleFk));
        cr.add(Restrictions.le("moduleRev", moduleRev));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        GUiCustomRecords result = (GUiCustomRecords) cr.uniqueResult();
        return result;
    }
    
    public GUiCustomRecords getLatestCustomRecord(long moduleFk, long moduleRev) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GUiCustomRecords.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("moduleFk", moduleFk));
        maxRevisionQuery.add(Restrictions.eq("moduleRev", moduleRev));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GUiCustomRecords.class);
        cr.add(Restrictions.eq("moduleFk", moduleFk));
        cr.add(Restrictions.eq("moduleRev", moduleRev));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        GUiCustomRecords result = (GUiCustomRecords) cr.uniqueResult();
        return result;
    }
    
    public List<GUiCustomRecords> getCustomRecordsByList(List<Long> moduleFk) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                    "FROM G_UI_CUSTOM_RECORDS A  \n" +
                    "  LEFT JOIN G_UI_CUSTOM_RECORDS B  \n" +
                    "      ON A.MODULE_FK = B.MODULE_FK AND A.REVISION < B.REVISION\n" +
                    "WHERE B.REVISION is NULL AND A.MODULE_FK IN (:moduleFk)");
            
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiCustomRecords.class);
        query.setParameterList("moduleFk", moduleFk);
        List<GUiCustomRecords> customRecords = query.list();
        return customRecords;
    }
    
    public GUiCustomRecords getCustomRecordByPk(long customRecordsPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUiCustomRecords.class);
        cr.add(Restrictions.eq("GUiCustomRecordsPk", customRecordsPk));
        GUiCustomRecords result = (GUiCustomRecords) cr.uniqueResult();
        return result;
    }
    
    public GUiElements getUiElementByPk(long elementPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUiElements.class);
        cr.add(Restrictions.eq("GUiElementsPk", elementPk));
        GUiElements result = (GUiElements) cr.uniqueResult();
        return result;
    }
    
    public List<GUiElements> getAllCustomElements(List<Long> gUiCustomRecordsFk, long moduleRev) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT alpha.*\n" +
                    "FROM G_UI_ELEMENTS alpha\n" +
                    "INNER JOIN\n" +
                    "  (SELECT ELEMENT_ID,\n" +
                    "    MAX(REVISION) REVISION\n" +
                    "  FROM G_UI_ELEMENTS\n" +
                    "  WHERE G_UI_CUSTOM_RECORDS_FK IN (:gUiCustomRecordsFk)\n" +
                    "  GROUP BY ELEMENT_ID\n" +
                    "  ) beta\n" +
                    "ON alpha.ELEMENT_ID = beta.ELEMENT_ID\n" +
                    "   AND alpha.REVISION = beta.REVISION "+
                    "   AND alpha.R_STATUS = 'A' ");
            
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiElements.class);
        query.setParameterList("gUiCustomRecordsFk", gUiCustomRecordsFk);
        //Execute query and get response:
        List<GUiElements> uiElements = query.list();
        return uiElements;
    }
    
    public boolean createOrUpdateCustomRecord(GUiCustomRecords customRecords) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(customRecords);
           tx.commit();
           session.close();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }
    
    public boolean createCustomElement(GUiElements uiEelement, String attributes) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        if(attributes != null){
            Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(attributes);
            uiEelement.setAttributes(clob);
        }
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(uiEelement);
           if(uiEelement.getElementId() == 0){
                uiEelement.setElementId(uiEelement.getGUiElementsPk());
           }
           tx.commit();
           session.close();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }
    
    public boolean saveOrUpdateElementData(GUiElementsData uiEelementData) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(uiEelementData);
           tx.commit();
           session.close();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }
}
