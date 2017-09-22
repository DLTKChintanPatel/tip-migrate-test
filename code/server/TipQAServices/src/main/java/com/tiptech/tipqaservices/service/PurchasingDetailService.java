/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.dao.PurchasingDetailDAO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "PurchasingDetailService")
@Scope("singleton")
public class PurchasingDetailService {

    final static Logger logger = LogManager.getLogger(ItemMasterService.class);
    
    @Autowired
    private ExportLicenseDAO exportLicenseDAO;
    
    @Autowired
    private PurchasingDetailDAO purchasingDetailDao;
    
    public List<PurchasingDetailListResponseDTO> getPurchasingDetailList(PurchasingDetailListRequestDTO request) throws Exception{
        
        List<PurchasingDetailListResponseDTO> response;
        
        Boolean allowProprietary = exportLicenseDAO.getAllowPropAttachments(request.getLoginId(), 
                request.getBusinessUnit(), request.getMasterBusinessUnit());
        
        response = purchasingDetailDao.getPuchasingDetailList(request, allowProprietary); 
        
        return response;      
        
    }
    
    public PurchasingDetailResponseDTO getPurchasingDetail(PurchasingDetailRequestDTO request) throws Exception{
        
        PurchasingDetailResponseDTO response = new PurchasingDetailResponseDTO();
        
        response.setClauses(purchasingDetailDao.getPuchasingDetailClause(request.getPoNumber(), request.getPoLine(), 
                    request.getBusinessUnit(), request.getMasterBusinessUnit()));
        response.setReceipts(purchasingDetailDao.getPuchasingDetailReceipts(request.getPoNumber(), request.getPoLine(), 
                    request.getBusinessUnit()));
        response.setShipments(purchasingDetailDao.getPuchasingDetailShipment(request.getPoNumber(), request.getPoLine(),
                    request.getReleaseNumber(), request.getBusinessUnit()));
       
        return response;      
        
    }
}
