/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SiCreateBeginRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateResponseDTO;
import com.tiptech.tipqaservices.dto.SiListRequestDTO;
import com.tiptech.tipqaservices.dto.SiListResponseDTO;
import com.tiptech.tipqaservices.dto.SiRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.SiRecordsResponseDTO;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import static oracle.jrockit.jfr.events.Bits.longValue;
import org.springframework.beans.BeanUtils;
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
    
    @Autowired
    private RiSetupDAO riSetupDAO;
    
    @Autowired
    private GManufacturerDAO gManufacturerDAO;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    EmailService emailService;
    
    public SiListResponseDTO getSiList(SiListRequestDTO request) throws Exception{
        SiListResponseDTO response = new SiListResponseDTO();
        List<RiRecord> siResults = riRecordDAO.getSiRecords(request.getBusinessUnit(),request.getSupplier());
        //Set Pwadmin object for SI in response
        RiPwadmin riPwadmin = securityDAO.getPwadmin(request.getSecurityGroups(), request.getBusinessUnit(), RiPwadmin.class);
        response.setRiPwadmin(riPwadmin);
        response.setSiRecords(siResults);
        return response;
    }
    
    public SiCreateBeginResponseDTO getSiconfig(SiCreateBeginRequestDTO request) throws Exception{
        SiCreateBeginResponseDTO response = new SiCreateBeginResponseDTO();
        RiSetup siConfig = riSetupDAO.getSiConfig(request.getBusinessUnit());
        List<GManufacturer> gManufacturer = gManufacturerDAO.getManufacturer(request.getBusinessUnit(), userService.getParentBusinessUnit(request.getBusinessUnit()));
        
        response.setgManufacturer(gManufacturer);
        response.setRiSetup(siConfig);
        return response;
    }
    
    public SiCreateResponseDTO SiCreate(SiCreateRequestDTO request) throws Exception{
        SiCreateResponseDTO response = new SiCreateResponseDTO();
        boolean isSuccess = false;
        RiRecord siRecord = new RiRecord();
        BeanUtils.copyProperties(request, siRecord);        
        siRecord.setRStatus("A");
        siRecord.setFromHost("F");
        siRecord.setInspStatus("W");
        siRecord.setInspOrigin("S");
        siRecord.setSerializedFrmHst("F");
        siRecord.setAttachmentGrp(0);
        siRecord.setReinspect("F");
        siRecord.setUsedInZ14Samp("F");
        siRecord.setUsedInAutoSamp("F");
        siRecord.setAutoReceiver("F");
        siRecord.setRevision(1);
        siRecord.setIsKeyDataModified("F");
        siRecord.setHasInspectorAttach("F");
        siRecord.setIsLotControlled("F");
        siRecord.setLotControlledFromHost("F");
        siRecord.setPurchDetailViewed("F");
        siRecord.setPurchAttachmentGrp(0);
        siRecord.setSerializedDateCd("F");
        siRecord.setIsLotSerial("F");
        siRecord.setInspRequired("T");
        siRecord.setQtyOpen(request.getLotQty());
        siRecord.setQtyAccepted(BigDecimal.ZERO);
        siRecord.setQtyRejected(BigDecimal.ZERO);
        siRecord.setQtyScrap(BigDecimal.ZERO);
        siRecord.setQtyMrb(BigDecimal.ZERO);
        siRecord.setIitype("O");
        siRecord.setTimeSpent(longValue(0));
        siRecord.setSrcDateInserted(dateUtils.getCurrentDBDate());
        siRecord.setSrcTotalQtyRcvd(BigDecimal.ZERO);
        siRecord.setSrcFullyReceived("F");
        siRecord.setDateModified(dateUtils.getCurrentDBDate());
        siRecord.setQtyDestroyed(BigDecimal.ZERO);
        siRecord.setOrigLotQty(BigDecimal.ZERO);
        
        isSuccess = riRecordDAO.createSIRecord(siRecord);
        response.setIsSuccess(isSuccess);
                                
        emailService.createEmailRecord(siRecord.getReceiverNum(), "RI", request.getWhoResp(), "NEW", 
          siRecord.getWhoModified(),siRecord.getBusinessUnit() ,siRecord.getPartNumber() , null, 
          null, siRecord.getRisn(), 0, null,  siRecord.getDueDate(), 
          null, null,  false, false);
        
        return response;
    }
    
     public SiRecordsResponseDTO getSIRecord(SiRecordsRequestDTO request) throws Exception{
        SiRecordsResponseDTO response = new SiRecordsResponseDTO();
        RiPoLineItem siRecord = riPoLineItemDAO.getSiRecordsForPO(request.getBusinessUnit(),request.getSupplier(),request.getPoNumber(),request.getPoLine(), request.getReqPoLineNumSi());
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
