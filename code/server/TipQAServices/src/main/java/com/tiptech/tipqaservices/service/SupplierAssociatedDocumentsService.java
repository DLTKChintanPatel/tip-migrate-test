// LINT_TAG 61CC9F0805E445F774FF800B3AADCD86E2AD5699058196EBFB57D8AF3B29C699
/**
 *
 * @author lgh
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierAssociatedDocumentsDAO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAssociatedDocumentsResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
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
            if(isNull(allowDenyMap)){
                throw new IllegalArgumentException(objToString(allowDenyMap, Map.class));
            }
            List<String> dmTypes = allowDenyMap.get("DMTypesView");
            
            if(isNull(request)){
                throw new IllegalArgumentException(objToString(request, PortalRequestDTO.class));
            }

            return supplierAssociatedDocumentsDAO.getSupplierAssociatedDocuments(request, dmTypes);
        }
        catch (Exception e){
            throw e;
        }
    }
}
