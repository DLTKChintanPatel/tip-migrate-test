// LINT_TAG 36AA74DA7CB15A679A99121C198C689D743AAD5FC940FF22703B70C13D3CE9B8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "NcProcessReportDAO")
@Transactional
public class NcProcessReportDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<NcProcessReport> getNcProcessReportTypeRecordsList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(NcProcessReport.class, conditions);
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

    public NcProcessReport getNcProcessReportRecordData(String ncRptType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getNcProcessReportRecordData(session, ncRptType, businessUnitList);
    }

    public NcProcessReport getNcProcessReportRecordData(Session session, String ncRptType, List<String> businessUnit) {
        Criteria cr = session.createCriteria(NcProcessReport.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ncRptType", ncRptType));

        List<NcProcessReport> ncProcessReportRecordList = cr.list();
        NcProcessReport ncProcessReportRecord = new NcProcessReport();
        if(ncProcessReportRecordList != null) {
            // bad setup with matching MBU CBU
            ncProcessReportRecord = ncProcessReportRecordList.get(0);
        }
        return ncProcessReportRecord;
    }

    public List<NcProcessReport> getNcProcessReportList(List<String> rptTypes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "ncRptType", rptTypes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(NcProcessReport.class, conditions);
    }
}
