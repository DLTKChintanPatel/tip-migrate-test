// LINT_TAG A554D3216C5B2718376413530203E8A034BC4E4214C091F814DFD51067575C3D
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
                    + "WHERE RPT_HEADER = :RPT_HEADER ");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("RPT_HEADER", req.getRptHeader());
        query.executeUpdate();
        return true;
    }
}
