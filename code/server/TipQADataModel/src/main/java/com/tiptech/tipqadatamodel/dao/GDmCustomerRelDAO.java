// LINT_TAG F3DCA9E4D1D15277F7E3E7B8E8A783A0C8C69870CEAFB20842F848094273ABDE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRel;
import com.tiptech.tipqadatamodel.dto.GDmCustomerRelResponseDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5597
 */
@Repository(value = "GDmCustomerRelDAO")
@Transactional
public class GDmCustomerRelDAO extends BaseDAO {
    
     @Autowired
    private SessionFactory sessionFactory;

    public GDmCustomerRel getGDmCustomerRel(DmDocument dmDocument, long siteId, GCustomer gCustomer, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmDocument", dmDocument, "gDmCustomerRelId"));
        if(siteId > 0){
            conditions.add(new QueryCondition(ConditionType.EQ, "siteId", siteId));
        }
        if(gCustomer.getGCustomerPk() > 0){
            conditions.add(new QueryCondition(ConditionType.EQ, "gCustomer", gCustomer, "gDmCustomerRelId"));
        }
        GDmCustomerRel gDmCustomerRel = querySingle(session, GDmCustomerRel.class, conditions);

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
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<GDmCustomerRelResponseDTO> result = new ArrayList<>();
        query.setParameter("DM_DOCUMENT_PK", dmDocumentPk);
        if(!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            GDmCustomerRelResponseDTO record = new GDmCustomerRelResponseDTO(element);
            result.add(record);
        }
        return result;
    }
    
     public Boolean deleteGDmCustomersRel(GDmCustomerRel req) throws Exception {
        // Manage an explicit transaction here (same pattern as saveGDmCustomerRel). The previous
        // implementation ran the native DELETE on sessionFactory.getCurrentSession() with no commit;
        // that request-bound (Open-Session-in-View) session does not commit write statements, so the
        // DELETE executed (executeUpdate reported affected rows, no error) but was rolled back when the
        // session closed - the row survived in the DB and re-adding the same customer tripped the
        // duplicate check. Committing our own transaction guarantees the delete is persisted.
        //
        // The row identity (primary key) is the composite (G_CUSTOMER_PK, DM_DOCUMENT_PK) - see
        // GDmCustomerRel.hbm.xml composite-id. SITE_ID is only a property (and the grid's Site Id column
        // is editable), so it is intentionally NOT part of the WHERE clause; the delete keys on the
        // primary key, scoped to the business unit, so the intended row is always removed.
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        int affectedRows = 0;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            StringBuilder sb = new StringBuilder(2000);
            sb.append("DELETE FROM G_DM_CUSTOMER_REL \n"
                    + "WHERE BUSINESS_UNIT = :BUSINESS_UNIT AND DM_DOCUMENT_PK = :DM_DOCUMENT_PK AND G_CUSTOMER_PK = :gCutomerPk");
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("gCutomerPk", req.getgCustomerPk());
            query.setParameter("BUSINESS_UNIT", req.getBusinessUnit());
            query.setParameter("DM_DOCUMENT_PK", req.getDmDocumentPk());
            affectedRows = query.executeUpdate();
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return affectedRows > 0;
    }
      public GCustomerSites getValidCustomer(long siteId,String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if (siteId>0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "siteId", siteId));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GCustomerSites> gCustomersList = queryList(GCustomerSites.class, conditions, session);
        if (gCustomersList.isEmpty()) {
            return null;
        }
        return gCustomersList.get(0);
    }
}
