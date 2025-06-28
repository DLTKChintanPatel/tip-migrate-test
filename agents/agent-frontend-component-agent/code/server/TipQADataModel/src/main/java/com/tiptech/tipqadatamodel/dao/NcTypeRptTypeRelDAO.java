// LINT_TAG 5A260DA7F647416C31B44BB500CD3E13B7CBA544FED35203E7CB139AEBEB7F4B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.GetNcTypeToNcProcessReportTypeDTO;
import com.tiptech.tipqadatamodel.dto.GetNcTypeToNcProcessReportTypeResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "NcTypeRptTypeRelDAO")
@Transactional
public class NcTypeRptTypeRelDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GetNcTypeToNcProcessReportTypeResponseDTO getNcTypeToNcProcessReportList(String businessUnit, String ncType) {
        GetNcTypeToNcProcessReportTypeResponseDTO response = new GetNcTypeToNcProcessReportTypeResponseDTO();
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT \n" +
                    " NC_TYPE_RPT_TYPE_REL.NC_TYPE, NC_TYPE_RPT_TYPE_REL.NC_RPT_TYPE, NC_TYPE_RPT_TYPE_REL.BUSINESS_UNIT, NC_TYPE_RPT_TYPE_REL.NC_TYPE_RPT_TYPE_REL_PK, \n" +
                    " NC_TYPE_RPT_TYPE_REL.WHO_MODIFIED, NC_TYPE_RPT_TYPE_REL.DATE_MODIFIED, \n" +
                    "         NC_PROCESS_REPORT.NC_RPT_INT_EXT,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_NEW,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_SPR,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_WPD,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_WCA,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_WD,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_WA,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_WCL,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_CLS,\n" +
                    "         NC_PROCESS_REPORT.ALLOW_REPORT_VD\n" +
                    "    FROM NC_TYPE_RPT_TYPE_REL LEFT JOIN NC_PROCESS_REPORT\n" +
                    "   ON (NC_TYPE_RPT_TYPE_REL.NC_RPT_TYPE = \n" +
                    "                  NC_PROCESS_REPORT.NC_RPT_TYPE)\n" +
                    "         AND (NC_TYPE_RPT_TYPE_REL.BUSINESS_UNIT = \n" +
                    "                  NC_PROCESS_REPORT.BUSINESS_UNIT)\n" +
                    "         WHERE NC_TYPE_RPT_TYPE_REL.BUSINESS_UNIT =  :businessUnit \n");
        if (!StringHelper.isNullorEmpty(ncType)) {
            sb.append("         AND NC_TYPE_RPT_TYPE_REL.NC_TYPE =  :ncType \n");
        }
        sb.append(" ORDER BY NC_TYPE_RPT_TYPE_REL.NC_TYPE, NC_TYPE_RPT_TYPE_REL.NC_RPT_TYPE");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        if (!StringHelper.isNullorEmpty(ncType)) {
            query.setParameter("ncType", ncType);
        }        
        query.setParameter("businessUnit", businessUnit);                
        List<Object[]> resultList = query.list();
        List<GetNcTypeToNcProcessReportTypeDTO> ncTypeToNcProcessReportList = new ArrayList<>();
        for(Object[] element: resultList){
            GetNcTypeToNcProcessReportTypeDTO record = new GetNcTypeToNcProcessReportTypeDTO(element);
            ncTypeToNcProcessReportList.add(record);
        }
        response.setNcTypeToNcProcessReportList(ncTypeToNcProcessReportList);
        return response;
    }

    public GetNcTypeToNcProcessReportTypeResponseDTO getNcTypeToNcProcessReportListByOrigBusinessUnit(String businessUnit, String ncType) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GetNcTypeToNcProcessReportTypeDTO> criteria = builder.createQuery(GetNcTypeToNcProcessReportTypeDTO.class);
        Root<NcTypeRptTypeRel> ncTypeRptTypeRelRoot = criteria.from(NcTypeRptTypeRel.class);
        Root<NcProcessReport> ncProcessReportRoot = criteria.from(NcProcessReport.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(ncTypeRptTypeRelRoot.get("ncType"), ncType));
        predicates.add(builder.equal(ncTypeRptTypeRelRoot.get("businessUnit"),businessUnit));
        predicates.add(builder.equal(ncTypeRptTypeRelRoot.get("ncRptType"), ncProcessReportRoot.get("ncRptType")));
        predicates.add(builder.equal(ncTypeRptTypeRelRoot.get("origBusinessUnit"), ncProcessReportRoot.get("businessUnit")));

        criteria.multiselect(ncTypeRptTypeRelRoot, ncProcessReportRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(ncTypeRptTypeRelRoot.get("ncRptType")));

        List<GetNcTypeToNcProcessReportTypeDTO> resultList = session.createQuery(criteria).getResultList();
        GetNcTypeToNcProcessReportTypeResponseDTO response = new GetNcTypeToNcProcessReportTypeResponseDTO();
        response.setNcTypeToNcProcessReportList(resultList);
        return response;
    }
    
    public NcTypeRptTypeRel getNcTypeToNcProcessReportRecord(String ncRptType, List<String> businessUnits, String ncType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncRptType", ncRptType));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));

        NcTypeRptTypeRel ncTypeRptTypeRelRecord = querySingle(session, NcTypeRptTypeRel.class, conditions);
        return ncTypeRptTypeRelRecord;
    }
    
    public void saveOrUpdateNcTypeRptTypeRel(NcTypeRptTypeRel ncTypeRptTypeRel, boolean isRecordNew) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if (isRecordNew) {
                session.save(ncTypeRptTypeRel);
            } else {
                session.update(ncTypeRptTypeRel);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void deleteNcTypeRptTypeRel(NcTypeRptTypeRel ncTypeRptTypeRel) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.delete(ncTypeRptTypeRel);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
}
