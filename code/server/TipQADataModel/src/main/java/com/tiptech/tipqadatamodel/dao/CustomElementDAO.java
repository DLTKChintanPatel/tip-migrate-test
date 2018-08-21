// LINT_TAG 1EFEB174C06221A67402277D0E163F72999A4C4CE0DDDBEDEED6D2FAA27A47FF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiElementsData;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.Clob;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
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
    
//    public List<GUiCustomRecords> getAllCustomRecord(long moduleFk, long moduleRev) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GUiCustomRecords.class);
//        cr.add(Restrictions.eq("moduleFk", moduleFk));
//        cr.add(Restrictions.le("moduleRev", moduleRev));
//        List<GUiCustomRecords> result = cr.list();
//        return result;
//    }
    
    public GUiElementsData getAlreadySavedData(long elementId, long moduleSn) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GUiElementsData.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("elementId", elementId));
        maxRevisionQuery.add(Restrictions.eq("moduleSn", moduleSn));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GUiElementsData.class);
        cr.add(Restrictions.eq("elementId", elementId));
        cr.add(Restrictions.eq("moduleSn", moduleSn));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        GUiElementsData result = (GUiElementsData) cr.uniqueResult();
        return result;
    }
    
    public List<GUiElementsData> getSavedDataBySn(long moduleSn, List<Long> elementIdList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                        "FROM G_UI_ELEMENTS_DATA A\n" +
                        "LEFT JOIN G_UI_ELEMENTS_DATA B\n" +
                        "ON A.ELEMENT_ID   = B.ELEMENT_ID\n" +
                        "AND A.MODULE_SN         = B.MODULE_SN\n" +
                        "AND A.REVISION          < B.REVISION\n" +
                        "WHERE B.REVISION       IS NULL\n" +
                        "AND A.ELEMENT_ID IN (:elementIdList)\n" +
                        "AND A.MODULE_SN = :moduleSn");
            
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiElementsData.class);
        query.setParameter("moduleSn", moduleSn);
        query.setParameterList("elementIdList", elementIdList);
        List<GUiElementsData> result = query.list();
        return result;
    }
    
    public GUiCustomRecords getMaxVersionedCustomRecord(long moduleFk, long moduleRev, String moduleName) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GUiCustomRecords.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("moduleFk", moduleFk));
        maxRevisionQuery.add(Restrictions.le("moduleRev", moduleRev));
        maxRevisionQuery.add(Restrictions.eq("moduleName", moduleName));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GUiCustomRecords.class);
        cr.add(Restrictions.eq("moduleFk", moduleFk));
        cr.add(Restrictions.le("moduleRev", moduleRev));
        cr.add(Restrictions.eq("moduleName", moduleName));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        GUiCustomRecords result = (GUiCustomRecords) cr.uniqueResult();
        return result;
    }
    
    public GUiCustomRecords getLatestCustomRecord(long moduleFk, long moduleRev, String moduleName) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GUiCustomRecords.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("moduleFk", moduleFk));
        maxRevisionQuery.add(Restrictions.eq("moduleRev", moduleRev));
        maxRevisionQuery.add(Restrictions.eq("moduleName", moduleName));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GUiCustomRecords.class);
        cr.add(Restrictions.eq("moduleFk", moduleFk));
        cr.add(Restrictions.eq("moduleRev", moduleRev));
        cr.add(Restrictions.eq("moduleName", moduleName));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        GUiCustomRecords result = (GUiCustomRecords) cr.uniqueResult();
        return result;
    }
    
    public List<GUiCustomRecords> getCustomRecordsByList(List<Long> moduleFk, String moduleName) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                    "FROM G_UI_CUSTOM_RECORDS A  \n" +
                    "  LEFT JOIN G_UI_CUSTOM_RECORDS B  \n" +
                    "      ON A.MODULE_FK = B.MODULE_FK "+
                    "      AND A.MODULE_NAME = B.MODULE_NAME\n" +
                    "      AND A.REVISION < B.REVISION\n" +
                    "WHERE B.REVISION is NULL AND \n"+
                    "       A.MODULE_FK IN (:moduleFk) \n"+
                    "       AND A.MODULE_NAME = :moduleName ");
            
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiCustomRecords.class);
        query.setParameter("moduleName", moduleName);
        query.setParameterList("moduleFk", moduleFk);
        List<GUiCustomRecords> customRecords = query.list();
        return customRecords;
    }
    
//    public GUiCustomRecords getCustomRecordByPk(long customRecordsPk) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GUiCustomRecords.class);
//        cr.add(Restrictions.eq("GUiCustomRecordsPk", customRecordsPk));
//        GUiCustomRecords result = (GUiCustomRecords) cr.uniqueResult();
//        return result;
//    }
    
    public GUiElements getUiElementByPk(long elementPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUiElements.class);
        cr.add(Restrictions.eq("GUiElementsPk", elementPk));
        GUiElements result = (GUiElements) cr.uniqueResult();
        return result;
    }
    
//    public List<GUiElements> getAllCustomElements(List<Long> gUiCustomRecordsFk, long moduleRev) {
//        StringBuilder sql = new StringBuilder(2048);
//        sql.append("SELECT alpha.*\n" +
//                    "FROM G_UI_ELEMENTS alpha\n" +
//                    "INNER JOIN\n" +
//                    "  (SELECT ELEMENT_ID,\n" +
//                    "    MAX(REVISION) REVISION\n" +
//                    "  FROM G_UI_ELEMENTS\n" +
//                    "  WHERE G_UI_CUSTOM_RECORDS_FK IN (:gUiCustomRecordsFk)\n" +
//                    "  GROUP BY ELEMENT_ID\n" +
//                    "  ) beta\n" +
//                    "ON alpha.ELEMENT_ID = beta.ELEMENT_ID\n" +
//                    "   AND alpha.REVISION = beta.REVISION "+
//                    "   AND alpha.R_STATUS = 'A' ");
//            
//        //Get current session and create query:
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sql.toString());
//        query.addEntity(GUiElements.class);
//        query.setParameterList("gUiCustomRecordsFk", gUiCustomRecordsFk);
//        //Execute query and get response:
//        List<GUiElements> uiElements = query.list();
//        return uiElements;
//    }
    
    public List<GUiElements> getAllElementsByPk(List<Long> gUiElementsPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUiElements.class);
        cr.add(Restrictions.in("GUiElementsPk", gUiElementsPk));
        List<GUiElements> result = cr.list();
        return result;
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
    
    public List<GUiElements> findCustomElements(String label, String elementType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.*\n" +
                    "FROM G_UI_ELEMENTS A\n" +
                    "INNER JOIN\n" +
                    "  (SELECT ELEMENT_ID,\n" +
                    "    MAX(REVISION) REVISION\n" +
                    "  FROM G_UI_ELEMENTS\n" +
                    "  WHERE 1=1\n");
        if(!StringHelper.isNullorEmpty(label)){            
            if(label.contains("%") || label.contains("_")){
                sql.append(" AND LABEL like :label \n");
            }
            else{            
                sql.append(" AND LABEL = :label \n");
            }
        }
        if(!StringHelper.isNullorEmpty(elementType)){            
            sql.append(" AND ELEMENT_TYPE = :elementType \n");
        }
        sql.append(" AND BUSINESS_UNIT = :businessUnit \n");
        sql.append(" GROUP BY ELEMENT_ID\n");
                    
        sql.append("  ) B\n" +
                    "ON A.ELEMENT_ID = B.ELEMENT_ID\n" +
                    "   AND A.REVISION = B.REVISION "+
                    "   AND A.R_STATUS = 'A' ");
            

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GUiElements.class);
        query.setParameter("businessUnit", businessUnit);
        if(!StringHelper.isNullorEmpty(label)){          
            query.setParameter("label", label);
        }
        if(!StringHelper.isNullorEmpty(elementType)){          
            query.setParameter("elementType", elementType);
        }
        List<GUiElements> result = query.list();
        return result;
    }
//    
//    public List<GUiElements> getCustomElement(String label, String elementType, String businessUnit) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GUiElements.class);
//        if(!StringHelper.isNullorEmpty(label)){
//           if(label.contains("%") || label.contains("_")){
//               cr.add(Restrictions.like("label", label));
//           }else{
//               cr.add(Restrictions.eq("label", label));
//           }
//        }
//        if(!StringHelper.isNullorEmpty(elementType)){
//            cr.add(Restrictions.eq("elementType", elementType));
//        }
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        List<GUiElements> result = cr.list();
//        return result;
//    }
    
    public List<GUiRecordsToElements> getElementsByCustomRecord(long guiCustomRecordsPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUiRecordsToElements.class);
        cr.add(Restrictions.eq("GUiCustomRecordsPk", guiCustomRecordsPk));
        List<GUiRecordsToElements> result = cr.list();
        return result;
    }
    
    public List<GUiElements> getSegmentAuditTrail(long elementId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUiElements.class);
        cr.add(Restrictions.eq("elementId", elementId));
        cr.addOrder(Order.desc("revision"));
        List<GUiElements> result = cr.list();
        return result;
    }
    
    public boolean updateRecordsToElementsRelation(GUiRecordsToElements operationToCustomRecord) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.save(operationToCustomRecord);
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
