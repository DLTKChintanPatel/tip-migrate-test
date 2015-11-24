/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SupplierApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierApprovalResponseDTO;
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

@Repository
@Transactional
public class SupplierApprovalDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
//    @Autowired
//    private BusinessUnitDAO businessUnitDAO;
    
    public List<SupplierApprovalResponseDTO> getSupplierApprovalHistory(SupplierApprovalRequestDTO aSupplierApprovalRequest) {    
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT s.SITE_CODE, s.SUPPLIER_STATUS, s.NEW_STATUS, s.C_REASON, s.LOGINID, s.C_DATETIME, v.STATUS_DESC, v.REVISED_BY, s.BUSINESS_UNIT ");
        sql.append("FROM SR_STAT_CHANGE s, SR_VALID_STATUS v ");
        sql.append("WHERE s.NEW_STATUS = v.STATUS_CODE AND s.SUPPLIER_STATUS = v.SUPPLIER_STATUS ");
        sql.append("AND (S.BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU)) AND V_NUMBER = :SUPPLIER ");
        
        if ((aSupplierApprovalRequest.getActivateSupplierBySiteCode()) && (aSupplierApprovalRequest.getSiteCode() != null)) {
            sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }
        
        sql.append("ORDER BY C_DATETIME DESC ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        if (aSupplierApprovalRequest.getMBU() != null) {
            query.setParameter("MBU", aSupplierApprovalRequest.getMBU());
        } else {
            query.setParameter("MBU", "");
        }
        
        if ((aSupplierApprovalRequest.getActivateSupplierBySiteCode()) && (aSupplierApprovalRequest.getSiteCode() != null)) {
            query.setParameter("SUPPLIER_SITE", aSupplierApprovalRequest.getSiteCode());
        }
        
        query.setParameter("SUPPLIER", aSupplierApprovalRequest.getSupplier());
        query.setParameter("BUSINESS_UNIT", aSupplierApprovalRequest.getBusinessUnit());
        
        List<Object[]> resultList = query.list();
        List<SupplierApprovalResponseDTO> supplierApprovalHistory = new ArrayList(resultList.size());
        for (Object[] approval: resultList){
            SupplierApprovalResponseDTO approvalDTO = new SupplierApprovalResponseDTO();
            approvalDTO.setSiteCode((String)approval[0]);
            approvalDTO.setSupplierStatus((String)approval[1]);
            approvalDTO.setMrpStatus((String)approval[2]);
            approvalDTO.setReasonStatusChanged((String)approval[3]);
            approvalDTO.setLoginid((String)approval[4]);
            approvalDTO.setDateRevised((Date)approval[5]);
            approvalDTO.setDescription((String)approval[6]);
            approvalDTO.setRevisedBy((String)approval[7]);
            approvalDTO.setBusinessUnit((String)approval[8]);
            supplierApprovalHistory.add(approvalDTO);
        }
        
        return supplierApprovalHistory;
    }
}    