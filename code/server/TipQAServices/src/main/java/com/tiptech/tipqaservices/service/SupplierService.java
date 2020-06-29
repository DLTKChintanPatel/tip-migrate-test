// LINT_TAG EA8597775E2BDDD4AF2405EB0331A273F12275CE6A48533D60C27BB3E4E6746B
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;

import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

@Service(value = "SupplierService")
@Scope("singleton")
public class SupplierService {

    @Autowired
    SupplierDAO supplierDAO;
    
    @Autowired
    GVendorDAO gVendorDAO;
    
    final static Logger logger = LogManager.getLogger(TestInspectService.class);  
    
    public SupplierSiteCodesResponseDTO getSupplierSiteCodes(SupplierSiteCodesRequestDTO requestDTO) {
        SupplierSiteCodesResponseDTO response = new SupplierSiteCodesResponseDTO();
        if(isNull(requestDTO)){
            throw new IllegalArgumentException(objToString(requestDTO, SupplierSiteCodesRequestDTO.class));            
        }
         GVendor gVendor = null;
        if (!requestDTO.getSupplier().contentEquals("%")) {
            gVendor = gVendorDAO.getGVendor(requestDTO.getSupplier(), requestDTO.getBusinessUnit());
        }
        if (requestDTO.getSupplier().contentEquals("%") || !isNull(gVendor)) {
            List<String> resultList = supplierDAO.getSupplierSiteCodesWithReports(requestDTO.getSupplier(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit(), requestDTO.getUseForReports());
            response.setSiteCodes(resultList);
            response.setgVendor(gVendor);
        }
        else {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Invalid Supplier");
        }
        
        return response;
    }
    
}
