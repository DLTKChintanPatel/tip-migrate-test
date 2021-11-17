// LINT_TAG B806B9D76011A243473E5729013D8C6E2E4A3A8E0174B1E00FFDEB6BB97F984B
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
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author jmc
 */
@Repository(value = "DmProcessReportDAO")
@Transactional
public class DmProcessReportDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public DmProcessReport getDmProcessReport(List<String> buList, String pageheader) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmProcessReport.class);
        cr.add(Restrictions.in("businessUnit", buList));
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
    
    public List<String> getDmProcessReportHeaderList(List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        String sql = "SELECT RPT_HEADER FROM DM_PROCESS_REPORT WHERE BUSINESS_UNIT IN ( :buList ) ORDER BY RPT_HEADER";

        NativeQuery query = session.createNativeQuery(sql);
        query.setParameterList("buList", buList);

        List<String> result = query.list();
        return result;
    }

    public List<DmProcessReport> getDmProcessReportList(List<String> businessUnits) {

        StringBuilder sb = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();
        buildDmProcessReportDataSelectSql(sb);
        sb.append(" FROM DM_PROCESS_REPORT \n");
        sb.append(" LEFT JOIN DM_PROCESS_REPORT_EXT \n");
        sb.append(" ON DM_PROCESS_REPORT.RPT_HEADER = DM_PROCESS_REPORT_EXT.RPT_HEADER \n");
        sb.append(" AND DM_PROCESS_REPORT.BUSINESS_UNIT = DM_PROCESS_REPORT_EXT.BUSINESS_UNIT \n");
        sb.append(" WHERE DM_PROCESS_REPORT.BUSINESS_UNIT IN (:businessUnits) \n");
        
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnits);
        
        List<DmProcessReport> response = new ArrayList<>();
        
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ){
            DmProcessReport report = prepareDmProcessReportFrmObject(item);
            response.add(report);
        }
        
        return response;
    }

    private void buildDmProcessReportDataSelectSql(StringBuilder sb) {
        sb.append(" SELECT DM_PROCESS_REPORT.RPT_HEADER, \n");
        sb.append(" DM_PROCESS_REPORT.RPT_ORDER, \n");
        sb.append(" DM_PROCESS_REPORT.DFLT_LINES_HEADER, \n");
        sb.append(" DM_PROCESS_REPORT.DFLT_LINES_BODY, \n");
        sb.append(" DM_PROCESS_REPORT.DFLT_LINES_FOOTER, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_REPORT_TITLE, \n");
        sb.append(" DM_PROCESS_REPORT.REPORT_TITLE, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_AUTHOR, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_OWNER, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_TITLE, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_PROJECT, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_TYPE, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_CATEGORY, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_DEPARTMENT, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_REVISION, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_DATE_RELEASED, \n");
        sb.append(" DM_PROCESS_REPORT.ADD_PAGE_HEADER, \n");
        sb.append(" DM_PROCESS_REPORT.ADD_PAGE_FOOTER, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_APPROVALS, \n");
        sb.append(" DM_PROCESS_REPORT.BUSINESS_UNIT, \n");
        sb.append(" DM_PROCESS_REPORT.REPORT_APPROVAL_TYPE, \n");
        sb.append(" DM_PROCESS_REPORT.PAGE_HEADER_MTSN, \n");
        sb.append(" DM_PROCESS_REPORT.PAGE_FOOTER_MTSN, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_CHKOUTIN_DETAILS, \n");
        sb.append(" DM_PROCESS_REPORT.DM_PROCESS_REPORT_PK, \n");
        sb.append(" DM_PROCESS_REPORT.SHOW_DM_REVISION, \n");
        sb.append(" DM_PROCESS_REPORT_EXT.REVISED_BY, \n");
        sb.append(" DM_PROCESS_REPORT_EXT.DATE_REVISED \n");
    }

    private DmProcessReport prepareDmProcessReportFrmObject(Object item[]) {
        DmProcessReport report = new DmProcessReport();
        report.setRptHeader((String) item[0]);
        report.setRptOrder(item[1] != null ? ((BigDecimal) item[1]).longValue() : null);
        report.setDfltLinesHeader(item[2] != null ? ((BigDecimal) item[2]).longValue() : null);
        report.setDfltLinesBody(item[3] != null ? ((BigDecimal) item[3]).longValue() : null);
        report.setDfltLinesFooter(item[4] != null ? ((BigDecimal) item[4]).longValue() : null);
        report.setShowReportTitle((String) item[5]);
        report.setReportTitle((String) item[6]);
        report.setShowAuthor((String) item[7]);
        report.setShowOwner((String) item[8]);
        report.setShowTitle((String) item[9]);
        report.setShowProject((String) item[10]);
        report.setShowType((String) item[11]);
        report.setShowCategory((String) item[12]);
        report.setShowDepartment((String) item[13]);
        report.setShowRevision((String) item[14]);
        report.setShowDateReleased((String) item[15]);
        report.setAddPageHeader((String) item[16]);
        report.setAddPageFooter((String) item[17]);
        report.setShowApprovals((String) item[18]);
        report.setBusinessUnit((String) item[19]);
        report.setReportApprovalType((String) item[20]);
        report.setPageHeaderMtsn(item[21] != null ? ((BigDecimal) item[21]).longValue() : null);
        report.setPageFooterMtsn(item[22] != null ? ((BigDecimal) item[22]).longValue() : null);
        report.setShowChkoutinDetails((String) item[23]);
        report.setDmProcessReportPk(item[24] != null ? ((BigDecimal) item[24]).longValue() : null);
        report.setShowDmRevision((String) item[25]);
        report.setRevisedBy((String) item[26]);
        report.setDateRevised((item[27] != null) ? (Date)item[27] : null);

        return report;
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

    public List<DmProcessReport> getDmProcessReportList(List<String> rptheaders, List<String> businessUnitList) {
        StringBuilder sb = new StringBuilder();

        buildDmProcessReportDataSelectSql(sb);
        sb.append(" FROM DM_PROCESS_REPORT \n");
        sb.append(" LEFT JOIN DM_PROCESS_REPORT_EXT \n");
        sb.append(" ON DM_PROCESS_REPORT.RPT_HEADER = DM_PROCESS_REPORT_EXT.RPT_HEADER \n");
        sb.append(" AND DM_PROCESS_REPORT.BUSINESS_UNIT = DM_PROCESS_REPORT_EXT.BUSINESS_UNIT \n");
        sb.append(" WHERE DM_PROCESS_REPORT.BUSINESS_UNIT IN (:businessUnits) \n");
        sb.append(" AND DM_PROCESS_REPORT.RPT_HEADER IN (:rptHeaders) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnits", businessUnitList);
        query.setParameterList("rptHeaders", rptheaders);

        List<DmProcessReport> dmProcessReports = new ArrayList<>();

        List<Object[]> qlist = query.list();
        for ( Object item[] : qlist ){
            DmProcessReport report = prepareDmProcessReportFrmObject(item);
            dmProcessReports.add(report);
        }
        return dmProcessReports;
    }

    public List<DmProcessReport> getDmProcessReportList(List<String> buList, String pageheader) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "rptHeader", pageheader));

        return queryList(DmProcessReport.class, conditions);
    }
}
