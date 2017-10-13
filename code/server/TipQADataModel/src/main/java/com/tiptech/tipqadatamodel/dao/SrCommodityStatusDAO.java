/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusResponseDTO;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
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
@Repository(value = "SrCommodityStatusDAO")
@Transactional
public class SrCommodityStatusDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public SrCommodityStatusDAO() {
    }

    public SrCommodityStatus getCommodityStatus(String commRefNum, String supplierNumber, String siteCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrCommodityStatus.class);
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("siteCode", siteCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        SrCommodityStatus srCommodityStatus = (SrCommodityStatus) cr.uniqueResult();
        return srCommodityStatus;
    }
    
    public Boolean saveCommodityStatus(SrCommodityStatus srCommodityStatus) throws SQLException{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srCommodityStatus); 
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }

        public List<SrCommodityStatusResponseDTO> getCommodityStatusList(String businessUnit, String supplierNumber, String siteCode){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
        "select  supplier_number, site_code, g_comm_code.comm_ref_num, comm_desc, supplier_status, \n" + 
                "who_modified, date_modified, sr_commodity_status.business_unit, sr_commodity_status_pk \n" + 
            "from g_comm_code, sr_commodity_status \n" +
            "where g_comm_code.business_unit = sr_commodity_status.business_unit and \n" +
                  "g_comm_code.comm_ref_num = sr_commodity_status.comm_ref_num and \n" +
                  "sr_commodity_status.business_unit = :businessUnit and \n" +
                  "sr_commodity_status.supplier_number = :supplierNumber and \n" +
                  "sr_commodity_status.site_code = :siteCode" );
                  
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("siteCode", siteCode);
        List<Object[]> queryResponse = query.list();
        List<SrCommodityStatusResponseDTO> response = new ArrayList();
        for(Object item[] : queryResponse){
            SrCommodityStatusResponseDTO commodityStatus = new SrCommodityStatusResponseDTO();
            
            commodityStatus.setSupplierNumber((String)item[0]);
            commodityStatus.setSiteCode((String)item[1]);
            commodityStatus.setCommDesc((String)item[3]);
            commodityStatus.setCommRefNum((String)item[2]);
            commodityStatus.setSupplierStatus((String)item[4]);
            commodityStatus.setWhoModified((String)item[5]);
            commodityStatus.setDateModified((Date)item[6]);
            commodityStatus.setBusinessUnit((String)item[7]);
            commodityStatus.setSrCommodityStatusPk(((BigDecimal)item[8]).longValueExact());
           response.add(commodityStatus);
        }
        
        return response;
    }
    
}
