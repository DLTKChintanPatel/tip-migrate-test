/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqaservices.dto.SiCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateResponseDTO;
import com.tiptech.tipqaservices.dto.SiListRequestDTO;
import com.tiptech.tipqaservices.dto.SiListResponseDTO;
import com.tiptech.tipqaservices.dto.SiRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.SiRecordsResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Anand
 */

@Service(value = "SourceInspectionService")
@Scope("singleton")
public class SourceInspectionService {
     
    @Autowired
    private RiRecordDAO riRecordDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private RiPoLineItemDAO riPoLineItemDAO;
    
    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;
    
    @Autowired
    private ItemDAO itemDAO;
    
    
    public SiListResponseDTO getSiList(SiListRequestDTO request) throws Exception{
        SiListResponseDTO response = new SiListResponseDTO();
        List<RiRecord> siResults = riRecordDAO.getSiRecords(request.getBusinessUnit(),request.getSupplier());
        //Set Pwadmin object for SI in response
        RiPwadmin riPwadmin = securityDAO.getPwadmin(request.getSecurityGroups(), request.getBusinessUnit(), RiPwadmin.class);
        response.setRiPwadmin(riPwadmin);
        response.setSiRecords(siResults);
        return response;
    }
    
//    public SiCreateResponseDTO getSiCreate(SiCreateRequestDTO request) throws Exception{
//        SiCreateResponseDTO response = new SiCreateResponseDTO();
//        
//        return response;
//    }
    
     public SiRecordsResponseDTO getSIRecord(SiRecordsRequestDTO request) throws Exception{
        SiRecordsResponseDTO response = new SiRecordsResponseDTO();
        RiPoLineItem siRecord = riPoLineItemDAO.getSiRecordsForPO(request.getBusinessUnit(),request.getSupplier(),request.getPoNumber(),request.getPoLine());
        if(siRecord.getPartNumber()!= null){
         GItemMaster siItem = itemDAO.getItemMaster(siRecord.getPartNumber(),request.getBusinessUnit(),request.getMasterBusinessUnit());
          response.setSiPartRecord(siItem);
        }
        GVendorSites vendorDetails = gVendorSitesDAO.getVendorDetails(request.getBusinessUnit(),request.getSiteCode());
        response.setVendorDetails(vendorDetails);
        response.setSiRecord(siRecord);
        return response;
    }
    
}
