//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dto.NonconformanceResponseDTO;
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
    
    public List<NonconformanceResponseDTO> getNonconformances(PortalRequestDTO aPortalRequest) throws Exception{
        try {           
            Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            List<String> ncTypes = allowDenyMap.get("NCTypesView");
            
            return nonconformanceDAO.getNonconformances(aPortalRequest, ncTypes);
        }
        catch (Exception e){
            throw e;
        }
    }
}