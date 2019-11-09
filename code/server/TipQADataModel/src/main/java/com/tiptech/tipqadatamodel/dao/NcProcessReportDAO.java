// LINT_TAG 1F21D68C5532244BA726100D225341ACBD224E79A1A0570AF9AABAE173102EFF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "NcProcessReportDAO")
@Transactional
public class NcProcessReportDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<NcProcessReport> getNcProcessReportTypeRecordsList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcProcessReport.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<NcProcessReport> ncProcessReportList = cr.list();
        return ncProcessReportList;
    }
    
    public NcProcessReport getNcProcessReportRecordData(String ncRptType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcProcessReportRecordData(session, ncRptType, businessUnit);
    }

    public NcProcessReport getNcProcessReportRecordData(Session session, String ncRptType, String businessUnit) {
        Criteria cr = session.createCriteria(NcProcessReport.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ncRptType", ncRptType));

        NcProcessReport ncProcessReportRecord = (NcProcessReport) cr.uniqueResult();
        return ncProcessReportRecord;
    }
}
