//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import java.util.List;
import java.util.Map;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class NonconformanceService {
  
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    //lgh - 12/3/2015: Portal nonconformance request is different than a standard nonconformance request in both the query and returned data.
    // please implement a new service method for standard nonconformances.
    public List<PortalNonconformanceResponseDTO> getPortalNonconformances(PortalRequestDTO aPortalRequest) throws Exception{
        try {           
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> ncTypes = allowDenyMap.get("NCTypesView");
            
            return nonconformanceDAO.getPortalNonconformances(aPortalRequest, ncTypes);
        }
        catch (Exception e){
            throw e;
        }
    }
}