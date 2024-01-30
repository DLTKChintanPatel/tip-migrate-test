package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierPartDAO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Rich Werning
 */

@Service(value = "SupplierPartService")
@Scope("singleton")
public class SupplierPartService {
    @Autowired
    private SupplierPartDAO supplierPartDAO;
    
    public List<SupplierPartResponseDTO> getSupplierPartStatus(PortalRequestDTO aRequest) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, PortalRequestDTO.class));
        }
        return supplierPartDAO.getSupplierPartStatus(aRequest);
    }
}
