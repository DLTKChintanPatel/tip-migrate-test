/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierPartCertificationsDAO;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationsResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */

@Service(value = "SupplierPartCertificationsService")
@Scope("singleton")
public class SupplierPartCertificationsService {
    @Autowired
    private SupplierPartCertificationsDAO partCertificationsDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    public List<SupplierPartCertificationsResponseDTO> getPartCertifications(PortalRequestDTO aRequest) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, PortalRequestDTO.class));
        }
        List<SrPnCert> results = partCertificationsDAO.getPartCertifications(aRequest);       

        List<SupplierPartCertificationsResponseDTO> partCertifications = new ArrayList(results.size());
        for (SrPnCert pnCert: results){
            if (!exportLicenseSvc.exportRestricted(pnCert.getPartNumber(), "", true)) {            
                SupplierPartCertificationsResponseDTO responseDTO = new SupplierPartCertificationsResponseDTO();
                responseDTO.setSiteCode(pnCert.getSiteCode());
                responseDTO.setBusinessUnit(pnCert.getBusinessUnit());
                responseDTO.setPartNumber(pnCert.getPartNumber());
                responseDTO.setCertified((pnCert.getCertificationFlag().equals("T")));
                responseDTO.setLoginId(pnCert.getLoginId());
                responseDTO.setChangeDate(pnCert.getChangeDate());
                partCertifications.add(responseDTO);
            }
        }
        
        return partCertifications;

        
//        return partCertificationsDAO.getPartCertifications(aRequest);        
    }
    
}
