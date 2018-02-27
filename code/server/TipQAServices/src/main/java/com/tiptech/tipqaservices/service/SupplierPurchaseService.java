package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierPurchaseDAO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPurchaseResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Rich Werning
 */

@Service(value = "SupplierPurchaseService")
@Scope("singleton")
public class SupplierPurchaseService {
    @Autowired
    private SupplierPurchaseDAO supplierPurchaseDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    public List<SupplierPurchaseResponseDTO> getSupplierPurchaseOrder(PortalRequestDTO aRequest) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, PortalRequestDTO.class));
        }
        String partNumber;
        List<Object[]> resultList = supplierPurchaseDAO.getSupplierPurchaseOrder(aRequest);
        
        List<SupplierPurchaseResponseDTO> responseList = new ArrayList(resultList.size());
        for (Object[] approval: resultList){
            partNumber = (String)approval[5];
            if (!exportLicenseSvc.exportRestricted(partNumber, "", true)) {                        
                SupplierPurchaseResponseDTO responseDTO = new SupplierPurchaseResponseDTO();
                responseDTO.setSiteCode((String)approval[0]);
                responseDTO.setBusinessUnit((String)approval[1]);
                responseDTO.setPoNumber((String)approval[2]);
                responseDTO.setPoLineNumber((BigDecimal)approval[3]);
                responseDTO.setPoLineStatus((String)approval[4]);
                responseDTO.setPartNumber(partNumber);
                responseDTO.setPartRevision((String)approval[6]);
                responseDTO.setDateScheduled((Date)approval[7]);
                responseDTO.setDatePromised((Date)approval[8]);
                responseDTO.setCommRefNum((String)approval[9]);
                responseDTO.setPartGroup((String)approval[10]);
                responseList.add(responseDTO);
            }
        }
        
        return responseList;
        
//        return supplierPurchaseDAO.getSupplierPurchaseOrder(aRequest);
    }
}
