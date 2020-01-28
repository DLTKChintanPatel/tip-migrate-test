// LINT_TAG B7596B6352600FA25AE5AAD95B5A9B66511B8A561C5ADC12429A76D32DB6BFBF
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
            List<String> resultList = supplierDAO.getSupplierSiteCodes(requestDTO.getSupplier(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
            response.setSiteCodes(resultList);
        }
        else {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Invalid Supplier");
        }
        
        return response;
    }
    
}
