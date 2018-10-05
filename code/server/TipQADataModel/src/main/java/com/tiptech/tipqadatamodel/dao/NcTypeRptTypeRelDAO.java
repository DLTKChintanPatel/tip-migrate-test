// LINT_TAG B031ACF15EF311BDEDC2D140977DB30636A0392450F582E72CCE78F877B2F478
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.GetNcTypeToNcProcessReportTypeDTO;
import com.tiptech.tipqadatamodel.dto.GetNcTypeToNcProcessReportTypeResponseDTO;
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
 * @author Dhaivat
 */

@Repository(value = "NcTypeRptTypeRelDAO")
@Transactional
public class NcTypeRptTypeRelDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GetNcTypeToNcProcessReportTypeResponseDTO getNcTypeToNcProcessReportList(String businessUnit, String ncType) {
        GetNcTypeToNcProcessReportTypeResponseDTO response = new GetNcTypeToNcProcessReportTypeResponseDTO();
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT NC_TYPE_RPT_TYPE_REL.*,\n" +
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
                    "         WHERE NC_TYPE_RPT_TYPE_REL.BUSINESS_UNIT =  :businessUnit \n" +
                    "         AND NC_TYPE_RPT_TYPE_REL.NC_TYPE =  :ncType \n" +
                    " ORDER BY NC_TYPE_RPT_TYPE_REL.NC_TYPE, NC_TYPE_RPT_TYPE_REL.NC_RPT_TYPE");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("ncType", ncType);        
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
    
    public NcTypeRptTypeRel getNcTypeToNcProcessReportRecord(String ncRptType, List<String> businessUnits, String ncType) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(NcTypeRptTypeRel.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("ncRptType", ncRptType));
        cr.add(Restrictions.eq("ncType", ncType));

        NcTypeRptTypeRel ncTypeRptTypeRelRecord = (NcTypeRptTypeRel) cr.uniqueResult();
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
