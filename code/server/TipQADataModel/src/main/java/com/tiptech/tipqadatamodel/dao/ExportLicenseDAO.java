package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetail;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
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
    
    public Boolean getAllowPropAttachments(String loginId, List<String> businessUnits) {
        if (businessUnits == null || loginId == null) {
            return null;//Malformed input.
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select count(*) as recCount ");
        sql.append("from AC_ID_SECGRP_REL rel, AC_SECURITY_GROUP ASG ");
        sql.append("where loginid = :loginId ");
        sql.append("and rel.business_unit = :businessUnit ");
        sql.append("and asg.security_group = rel.security_Group ");
        sql.append("and asg.business_unit in :businessUnits ");
        sql.append("and asg.ALLOW_PROPRIETARY_ATTACHMENTS = 'T'");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnits.get(0));
        query.setParameterList("businessUnits", businessUnits);

        //Execute query and return result:
        long result = ((Number) query.uniqueResult()).longValue();
        return result > 0; 
    }
    
    public List getLoginCountryCodes(String loginId) {
        if (loginId == null){
            return null;//Malformed input.
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery("select COUNTRY_CODE from AC_ID_COUNTRY_CODE_REL where LOGINID = :loginId");
        query.setParameter("loginId", loginId);
        
        List result = query.list();
        return result;        
    }
            
    public GItemMaster getPartProperties(String partNumber, List<String> businessUnits) {
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT PROPRIETARY, COUNTRY_CODE FROM G_ITEM_MASTER ");
        sql.append("where PART_NUMBER = :partNumber and BUSINESS_UNIT in :businessUnits ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("partNumber", partNumber);
        query.setParameterList("businessUnits", businessUnits);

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
    
    public List<AcExportLicenseDetail> getLicenseDetails(List<String> businessUnits) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select AD.*, AE.EXPORT_DATE_VALID from AC_EXPORT_LICENSE_DETAIL AD, AC_EXPORT_LICENSE AE ");
        sql.append("where AD.BUSINESS_UNIT in :businessUnits ");
        sql.append("and AD.ELSN = AE.ELSN "); 
        sql.append("and AD.BUSINESS_UNIT = AE.BUSINESS_UNIT ");
        sql.append("and AE.R_STATUS = 'A' ");
        sql.append("and AE.EXPORT_DATE_VALID IS NOT NULL ");
        sql.append("ORDER BY AD.ELSN, AD.BUSINESS_UNIT ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnits", businessUnits);

        AcExportLicenseDetail tempObj = null;
        List<Object[]> templist =  query.list();  
        List<AcExportLicenseDetail> acExportLicenseDetail = new ArrayList();
        Date currentDate = new Date();

        for(Object[] record : templist){
            if(currentDate.before((Date) record[13])){
                tempObj = new AcExportLicenseDetail();
                tempObj.updateObject(record);
                acExportLicenseDetail.add(tempObj);
            }
        }
        
        return acExportLicenseDetail;        
    }
}
