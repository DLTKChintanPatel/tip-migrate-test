/**
 *
 * @author lgh
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierAssociatedDocumentsDAO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAssociatedDocumentsResponseDTO;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "SupplierAssociatedDocumentsService")
@Scope("singleton")
public class SupplierAssociatedDocumentsService {
    
    @Autowired
    private SupplierAssociatedDocumentsDAO supplierAssociatedDocumentsDAO;
    
    @Autowired
    private UserInfo userInfo;
       
    public List<SupplierAssociatedDocumentsResponseDTO> getSupplierAssociatedDocuments(PortalRequestDTO request) throws Exception{
        try {
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> dmTypes = allowDenyMap.get("DMTypesView");
            
            return supplierAssociatedDocumentsDAO.getSupplierAssociatedDocuments(request, dmTypes);
        }
        catch (Exception e){
            throw e;
        }
    }
}
