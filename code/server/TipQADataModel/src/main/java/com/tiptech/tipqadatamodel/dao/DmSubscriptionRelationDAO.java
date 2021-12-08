// LINT_TAG 93BD9F56CB793D4EE8304A5E8B69DC52EB4D192017DA30EAA1CE130915812A25
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.DmSubscriptionRelationResponseDTO;
import java.util.ArrayList;
import java.util.List;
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
 * @author jmc
 */
@Repository(value = "DmSubscriptionRelationDAO")
@Transactional
public class DmSubscriptionRelationDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public DmSubscriptionRelation getDmSubscriptionRel(long dmsn, String loginid, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmSubscriptionRelation.class);
        cr.add(Restrictions.eq("dmsn", dmsn));
        cr.add(Restrictions.eq("loginid", loginid));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        DmSubscriptionRelation dmSubscriptionRelation = (DmSubscriptionRelation) cr.uniqueResult();

        return dmSubscriptionRelation;
    }

    public Boolean saveDmSubscriptionRelation(DmSubscriptionRelation smRecord, Session session) throws Exception {
        session.saveOrUpdate(smRecord);

        return true;
    }

    public Boolean saveDmSubscriptionRelation(DmSubscriptionRelation smRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(smRecord);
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

    public List<DmSubscriptionRelationResponseDTO> getDmSubscriptionRelationList(String businessUnit, long dmsn) {

        StringBuilder sql = new StringBuilder(2048); // TODO 

        sql.append(" SELECT DM_SUBSCRIPTION_RELATION.DMSN, DM_SUBSCRIPTION_RELATION.LOGINID, DM_SUBSCRIPTION_RELATION.BUSINESS_UNIT, DM_SUBSCRIPTION_RELATION.DATE_MODIFIED, DM_SUBSCRIPTION_RELATION.WHO_MODIFIED, "
                + "DM_SUBSCRIPTION_RELATION.SUBSCRIPTION_IDENT, DM_SUBSCRIPTION_RELATION.DM_SUBSCRIPTION_RELATION_PK, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, AC_IDS.PHONE, AC_IDS.EMAIL,"
                + "AC_IDS_BUM.PERSONNEL_TITLE, AC_IDS_BUM.DEPT_NUM, G_DEPARTMENTS.DEPT_NAME FROM  DM_SUBSCRIPTION_RELATION LEFT JOIN AC_IDS ON  "
                + "(DM_SUBSCRIPTION_RELATION.LOGINID=AC_IDS.LOGINID)  LEFT JOIN AC_IDS_BUM ON  (DM_SUBSCRIPTION_RELATION.LOGINID=AC_IDS_BUM.LOGINID)"
                + "AND  (DM_SUBSCRIPTION_RELATION.BUSINESS_UNIT=AC_IDS_BUM.BUSINESS_UNIT) LEFT JOIN G_DEPARTMENTS ON  (AC_IDS_BUM.DEPT_NUM=G_DEPARTMENTS.DEPT_NUMBER)  AND "
                + "(AC_IDS_BUM.BUSINESS_UNIT=G_DEPARTMENTS.BUSINESS_UNIT)  WHERE (AC_IDS.R_STATUS ='A')AND (DM_SUBSCRIPTION_RELATION.DMSN = :DMSN) AND "
                + "(DM_SUBSCRIPTION_RELATION.BUSINESS_UNIT = :BUSINESS_UNIT) "
                + "ORDER BY DM_SUBSCRIPTION_RELATION.LOGINID");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        List<DmSubscriptionRelationResponseDTO> result = new ArrayList<>();
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("DMSN", dmsn);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmSubscriptionRelationResponseDTO record = new DmSubscriptionRelationResponseDTO(element);  //QARBON -->DM_SUBSCRIPTION_RELATION
            result.add(record);
        }
        return result;
    }

    public Boolean deleteDmSubscriptionRel(DmSubscriptionRelation req) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_SUBSCRIPTION_RELATION \n"
                + "WHERE LOGINID = :LOGINID  AND BUSINESS_UNIT = :BUSINESS_UNIT  AND DMSN = :DMSN ");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("LOGINID", req.getLoginid());
        query.setParameter("BUSINESS_UNIT", req.getBusinessUnit());
        query.setParameter("DMSN", req.getDmsn());
        query.executeUpdate();
        return true;
    }
}
