/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationsResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "SupplierPartCertificationsDAO")
@Transactional
public class SupplierPartCertificationsDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SrPnCert> getPartCertifications(PortalRequestDTO aPartCertificationsRequest) { 
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(SrPnCert.class);
        cr.add(Restrictions.eq("supplierNumber", aPartCertificationsRequest.getSupplier()));
        
        if (aPartCertificationsRequest.getMasterBusinessUnit() != null) {
            String businessUnits[] = {aPartCertificationsRequest.getBusinessUnit(), aPartCertificationsRequest.getMasterBusinessUnit()};
            cr.add(Restrictions.in("businessUnit", businessUnits));
        }
        else {
            cr.add(Restrictions.eq("businessUnit", aPartCertificationsRequest.getBusinessUnit()));    
        }
        
        if ((aPartCertificationsRequest.getActivateSupplierBySiteCode()) && (aPartCertificationsRequest.getSiteCode() != null))
            cr.add(Restrictions.eq("siteCode", aPartCertificationsRequest.getSiteCode()));
       
        List pnCerts = cr.list();
        return pnCerts;        
//        List<SrPnCert> pnCerts = cr.list();        
//        List<SupplierPartCertificationsResponseDTO> partCertifications = new ArrayList(pnCerts.size());
//        for (SrPnCert pnCert: pnCerts){
//            SupplierPartCertificationsResponseDTO responseDTO = new SupplierPartCertificationsResponseDTO();
//            responseDTO.setSiteCode(pnCert.getSiteCode());
//            responseDTO.setBusinessUnit(pnCert.getBusinessUnit());
//            responseDTO.setPartNumber(pnCert.getPartNumber());
//            responseDTO.setCertified((pnCert.getCertificationFlag().equals("T")));
//            responseDTO.setLoginId(pnCert.getLoginId());
//            responseDTO.setChangeDate(pnCert.getChangeDate());
//            partCertifications.add(responseDTO);
//        }
//        
//        return partCertifications;
    }
    
}
