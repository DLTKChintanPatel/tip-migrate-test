// LINT_TAG 677ABB891E85CF97C4CCDA23055DB12BCF26047E0725B227DBBBDE411D008058
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmProcessReportExt;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rafiul
 */

@Repository(value = "DmProcessReportExtDAO")
@Transactional
public class DmProcessReportExtDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
     public DmProcessReportExt saveDmProcessReportExt(DmProcessReportExt smRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(smRecord);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return smRecord;
    }
     
     public Boolean deleteDmProcessReportExt(DmProcessReportExt req) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_PROCESS_REPORT_EXT \n"
                    + "WHERE RPT_HEADER = :RPT_HEADER AND BUSINESS_UNIT = :BUSINESS_UNIT");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("RPT_HEADER", req.getRptHeader());
        query.setParameter("BUSINESS_UNIT", req.getBusinessUnit());
        query.executeUpdate();
        return true;
    }
}
