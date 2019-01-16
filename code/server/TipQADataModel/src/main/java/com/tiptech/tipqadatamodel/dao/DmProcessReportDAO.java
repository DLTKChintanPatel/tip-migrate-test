// LINT_TAG 4998AE789E744820BDB655909AA4021CBF95356BA7DB6B8A7043C166AA46BFFC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

/**
 *
 * @author CSD5596
 */
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
import com.tiptech.tipqadatamodel.domain.DmProcessReport;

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
@Repository(value = "DmProcessReportDAO")
@Transactional
public class DmProcessReportDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public DmProcessReport getDmProcessReport(String businessUnit, String pageheader) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmProcessReport.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rptHeader", pageheader));
        DmProcessReport dmSubscriptionRelation = (DmProcessReport) cr.uniqueResult();

        return dmSubscriptionRelation;
    }

    public Boolean saveDmProcessReport(DmProcessReport smRecord, Session session) throws Exception {
        session.saveOrUpdate(smRecord);
        return true;
    }

    public DmProcessReport saveDmProcessReport(DmProcessReport smRecord) throws Exception {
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

    public List<DmProcessReport> getDmProcessReportList(List<String> businessUnits) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmProcessReport.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<DmProcessReport> list = cr.list();
        return list;
    }

    public Boolean deleteDmProcessReport(DmProcessReport req) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_PROCESS_REPORT \n"
                + "WHERE DM_PROCESS_REPORT_PK = :DM_PROCESS_REPORTPK ");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("DM_PROCESS_REPORTPK", req.getDmProcessReportPk());
        query.executeUpdate();
        return true;
    }
}
