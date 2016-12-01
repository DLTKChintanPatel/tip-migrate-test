package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dto.SupplierSiteDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class SupplierService {

    @Autowired
    SupplierDAO supplierDAO;

    final static Logger logger = LogManager.getLogger(TestInspectService.class);  
    
    public SupplierSiteCodesResponseDTO getSupplierSiteCodes(SupplierSiteCodesRequestDTO requestDTO) {
        List<SupplierSiteDTO> resultList = supplierDAO.getSupplierSiteCodes(requestDTO.getSupplier(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
        SupplierSiteCodesResponseDTO responseList = new SupplierSiteCodesResponseDTO();
        if(resultList != null){
            responseList.setSupplierSites(resultList);
        }
        return responseList;
    }
}
