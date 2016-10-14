package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetail;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Date;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository(value = "ExportLicenseDAO")
@Transactional
public class ExportLicenseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public Boolean getAllowPropAttachments(String loginId, String businessUnit, String masterBU) {
        if (businessUnit == null || loginId == null){
            return null;//Malformed input.
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select count(*) as recCount ");
        sql.append("from AC_ID_SECGRP_REL rel, AC_SECURITY_GROUP ASG ");
        sql.append("where loginid = :loginId ");
        sql.append("and rel.business_Unit = :businessUnit ");
        sql.append("and asg.security_group = rel.security_Group ");
        sql.append("and asg.business_Unit in (:businessUnit, :masterBusinessUnit) ");
        sql.append("and asg.ALLOW_PROPRIETARY_ATTACHMENTS = 'T'");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBU);
        //Execute query and return result:
        long result = ((Number) query.uniqueResult()).longValue();
        return result > 0; 
    }
    
    public List getLoginCountryCodes(String loginId) {
        if (loginId == null){
            return null;//Malformed input.
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery("select COUNTRY_CODE from AC_ID_COUNTRY_CODE_REL where LOGINID = :loginId");
        query.setParameter("loginId", loginId);
        
        List result = query.list();
        return result;        
    }
            
    public GItemMaster getPartProperties(String partNumber, String businessUnit, String masterBU) {
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT PROPRIETARY, COUNTRY_CODE FROM G_ITEM_MASTER ");
        sql.append("where PART_NUMBER = :partNumber and BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBU);
        GItemMaster response = new GItemMaster();
        Object[] o  = (Object[])query.uniqueResult();
        if (o != null) {
            response.setProprietary((String)o[0]);
            response.setCountryCode((String)o[1]);            
        } else {
            response.setProprietary("F");
            response.setCountryCode("");
        }
        
        return response;
    }
    
    public List<AcExportLicenseDetail> getLicenseDetails(String businessUnit, String masterBU) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select * from AC_EXPORT_LICENSE_DETAIL ");
        sql.append("where BUSINESS_UNIT in  (:businessUnit, :masterBusinessUnit) ");
        sql.append("and (exists (select ELSN from AC_EXPORT_LICENSE "); 
        sql.append("  where ELSN = AC_EXPORT_LICENSE_DETAIL.ELSN ");
        sql.append("  and BUSINESS_UNIT = AC_EXPORT_LICENSE_DETAIL.BUSINESS_UNIT and R_STATUS = 'A' ");
        sql.append("  and (EXPORT_DATE_VALID is null or EXPORT_DATE_VALID >= :dateValid))) ");
        sql.append("ORDER BY ELSN, BUSINESS_UNIT ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(AcExportLicenseDetail.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBU);
        LocalDate date = LocalDate.now();
        Date saveDate = new Date(date.toEpochDay());
        query.setParameter("dateValid", saveDate);
        
        List acExportLicenseDetail =  query.list();        
        return acExportLicenseDetail;        
    }
}
