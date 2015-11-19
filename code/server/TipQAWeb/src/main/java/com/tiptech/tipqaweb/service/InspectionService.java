package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import java.util.List;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class InspectionService {
  
    @Autowired
    private InspectionDAO inspectionDAO;
    
    // TODO: RJH - will need to fill-in a return object here.
    public void getInspectionDTOs(InspectionListingRequestDTO inspectionListingRequestDTO) throws Exception {
        
        // Get the IP Setup.
        List<IpSetup> ipSetupList = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());
        List<GOperationStatus> gOperationStatusList = inspectionDAO.getGOperationStatus(inspectionListingRequestDTO.getBusinessUnit());
        
        
        
    }
}
