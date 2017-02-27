/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SupplierProcessCapabilityResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import java.util.ArrayList;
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
 * @author lgh
 */

@Repository(value = "SupplierProcessCapabilityDAO")
@Transactional
public class SupplierProcessCapabilityDAO {
    @Autowired
    private SessionFactory sessionFactory;
       
    public List<SupplierProcessCapabilityResponseDTO> getProcessCapabilities(PortalRequestDTO aProcessCapabilityRequest) {    
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT s.SITE_CODE, s.STATUS, s.PROCESS_CODE, s.LOGIN_ID, s.ADD_DATE, s.BUSINESS_UNIT, p.STATUS_DESC ");
        sql.append("FROM SR_P_CODES s, SR_P_CODE_STATUS p ");
        sql.append("WHERE s.STATUS = p.STATUS_CODE AND s.R_STATUS = 'A' ");
        sql.append("AND (S.BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU)) AND SUPPLIER_NUMBER = :SUPPLIER ");
        
        if ((aProcessCapabilityRequest.getActivateSupplierBySiteCode()) && (aProcessCapabilityRequest.getSiteCode() != null)) {
            sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }
        
        sql.append("ORDER BY PROCESS_CODE ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        if (aProcessCapabilityRequest.getMasterBusinessUnit() != null) {
            query.setParameter("MBU", aProcessCapabilityRequest.getMasterBusinessUnit());
        } else {
            query.setParameter("MBU", "");
        }
        
        if ((aProcessCapabilityRequest.getActivateSupplierBySiteCode()) && (aProcessCapabilityRequest.getSiteCode() != null)) {
            query.setParameter("SUPPLIER_SITE", aProcessCapabilityRequest.getSiteCode());
        }
        
        query.setParameter("SUPPLIER", aProcessCapabilityRequest.getSupplier());
        query.setParameter("BUSINESS_UNIT", aProcessCapabilityRequest.getBusinessUnit());
        
        List<Object[]> resultList = query.list();
        List<SupplierProcessCapabilityResponseDTO> processCapability = new ArrayList(resultList.size());
        for (Object[] process: resultList){
            SupplierProcessCapabilityResponseDTO approvalDTO = new SupplierProcessCapabilityResponseDTO();
            approvalDTO.setSiteCode((String)process[0]);
            approvalDTO.setStatus((String)process[1]);
            approvalDTO.setProcessCode((String)process[2]);
            approvalDTO.setLoginId((String)process[3]);
            approvalDTO.setAddDate((Date)process[4]);
            approvalDTO.setBusinessUnit((String)process[5]);
            approvalDTO.setStatusDescription((String)process[6]);

            processCapability.add(approvalDTO);
        }
        
        return processCapability;
    }    
}
