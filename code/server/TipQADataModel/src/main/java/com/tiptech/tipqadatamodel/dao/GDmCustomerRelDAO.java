// LINT_TAG F00FCD521E3527BFA75E066DD751CBF738C4B45CEF97E690AD76AC516154E593
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRel;
import com.tiptech.tipqadatamodel.dto.GDmCustomerRelResponseDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5597
 */
@Repository(value = "GDmCustomerRelDAO")
@Transactional
public class GDmCustomerRelDAO {
    
     @Autowired
    private SessionFactory sessionFactory;

    public GDmCustomerRel getGDmCustomerRel(long dmDocumentPk, long siteId, long gCustomerPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDmCustomerRel.class);
        cr.add(Restrictions.eq("dmDocumentPk", dmDocumentPk));
        if(siteId > 0){
            cr.add(Restrictions.eq("siteId", siteId));
        }
        if(gCustomerPk > 0){
            cr.add(Restrictions.eq("gCustomerPk", gCustomerPk));
        }
       // cr.add(Restrictions.eq("businessUnit", businessUnit));
        GDmCustomerRel gDmCustomerRel = (GDmCustomerRel) cr.uniqueResult();

        return gDmCustomerRel;
    }

    public Boolean deleteGDmCustomerRel(GDmCustomerRel gDmCustomerRel) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(gDmCustomerRel);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public Boolean saveGDmCustomerRel(GDmCustomerRel gDmCustomerRel, boolean isNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew){
                session.save(gDmCustomerRel);
            } else {
                session.update(gDmCustomerRel);
            }
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<GDmCustomerRelResponseDTO> getGDmCustomerRelList(long dmDocumentPk, String customer) {

        StringBuilder sql = new StringBuilder(2048); // need to do proper queris
        sql.append("SELECT R.BUSINESS_UNIT, R.DM_DOCUMENT_PK, R.G_CUSTOMER_PK, R.SITE_ID, R.WHO_MODIFIED, R.DATE_MODIFIED, "
                + "GCS.CUSTOMER_NUMBER,GCS.CUSTOMER_NAME_2,GCS.SITE_ID,GCS.INSTITUTION,GCS.STATE,GCS.ADDRESS1,GCS.ADDRESS2,GCS.ADDRESS3,GCS.ADDRESS4\n"
                + "FROM G_DM_CUSTOMER_REL R, G_CUSTOMER_SITES GCS\n"
                + "WHERE (R.SITE_ID = GCS.SITE_ID)\n"
                + "AND R.DM_DOCUMENT_PK = :DM_DOCUMENT_PK\n");
        if(!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND GCS.CUSTOMER_NUMBER = :customer\n");
        }
        sql.append("ORDER BY R.SITE_ID");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        List<GDmCustomerRelResponseDTO> result = new ArrayList<>();
        query.setParameter("DM_DOCUMENT_PK", dmDocumentPk);
        if(!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            GDmCustomerRelResponseDTO record = new GDmCustomerRelResponseDTO(element);  //QARBON -->G_DM_CUSTOMER_REL
            result.add(record);
        }
        return result;
    }
    
     public Boolean deleteGDmCustomersRel(GDmCustomerRel req) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_DM_CUSTOMER_REL \n"
                + "WHERE SITE_ID = :SITE_ID AND BUSINESS_UNIT = :BUSINESS_UNIT  AND DM_DOCUMENT_PK = :DM_DOCUMENT_PK AND G_CUSTOMER_PK = :gCutomerPk");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("SITE_ID", req.getSiteId());
        query.setParameter("gCutomerPk", req.getgCustomerPk());
        query.setParameter("BUSINESS_UNIT", req.getBusinessUnit());
        query.setParameter("DM_DOCUMENT_PK", req.getDmDocumentPk());
        query.executeUpdate();
        return true;
    }
      public GCustomerSites getValidCustomer(long siteId,String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCustomerSites.class);
        if (siteId>0) {
            cr.add(Restrictions.eq("siteId", siteId));
        }
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
       List<GCustomerSites> gCustomersList = (List<GCustomerSites>) cr.list();
       if (gCustomersList.isEmpty()) {
            return null;
        }
        return gCustomersList.get(0);
    }
}
