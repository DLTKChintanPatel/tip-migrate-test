/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dto.DMDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Anand
 */

@Service(value = "DMDocumentService")
@Scope("singleton")
public class DMDocumentService {
    
    final static Logger logger = LogManager.getLogger(SupplierMasterService.class);
    
    @Autowired
    DMDocumentDAO dmDocumentDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public List<DmDocumentResultDTO> getDmDocumentList(DMDocumentQueryRequestDTO req) {
        
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            if(isNull(allowDenyMap)){
                throw new IllegalArgumentException(DebugUtility.objToString(allowDenyMap, Map.class));
            }
            List<String> dmTypes = allowDenyMap.get("DMTypesView");
            
        List<DmDocumentResultDTO> responseList = null;
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        responseList = dmDocumentDAO.getDmDocumentQueryList(req , businessUnitList, dmTypes);

        return responseList;
    }
    
}
