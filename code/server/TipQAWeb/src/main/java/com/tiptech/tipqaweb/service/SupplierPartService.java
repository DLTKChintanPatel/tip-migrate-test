package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.SupplierPartDAO;
import com.tiptech.tipqadatamodel.dto.SupplierPartRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Rich Werning
 */

@Service
@Scope("singleton")
public class SupplierPartService {
    @Autowired
    private SupplierPartDAO supplierPartDAO;
    
    public List<SupplierPartResponseDTO> getSupplierPartStatus(SupplierPartRequestDTO aRequest) {
        return supplierPartDAO.getSupplierPartStatus(aRequest);
    }
}
