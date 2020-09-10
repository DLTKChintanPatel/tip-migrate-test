// LINT_TAG 6211546E9C7056C681EB2DE3AEA12F087631BE4A7C8D3AF5D8CFC3D3189D6000
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportFullDTO;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static org.springframework.beans.BeanUtils.copyProperties;


@Repository(value = "ApqProcessReportDAO")
@Transactional
public class ApqProcessReportDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<ApqProcessReportFullDTO> getApqProcessReportTypeRecordsList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ApqProcessReport.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<ApqProcessReport> apqProcessReportList = cr.list();
        ArrayList<ApqProcessReportFullDTO> dtoList = new ArrayList<>();
        for(ApqProcessReport record : apqProcessReportList) {
            ApqProcessReportFullDTO dto = new ApqProcessReportFullDTO();
            copyProperties(record, dto);
            dtoList.add(dto);
        }
        return dtoList;
    }
    
    public ApqProcessReport getApqProcessReportRecordData(String apqRptType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getApqProcessReportRecordData(session, apqRptType, businessUnit);
    }

    public ApqProcessReport getApqProcessReportRecordData(Session session, String apqRptType, String businessUnit) {
        Criteria cr = session.createCriteria(ApqProcessReport.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.eq("apqRptType", apqRptType));

        ApqProcessReport apqProcessReportRecord = (ApqProcessReport) cr.uniqueResult();
        return apqProcessReportRecord;
    }
}
