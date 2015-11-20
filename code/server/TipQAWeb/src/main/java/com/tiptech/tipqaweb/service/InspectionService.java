package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionResponseDTO;
import java.util.List;
import java.util.Map;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class InspectionService {
  
    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired UserService userService;
    
    // TODO: RJH - will need to fill-in a return object here.
    public InspectionResponseDTO getInspectionDTO(InspectionListingRequestDTO inspectionListingRequestDTO) throws Exception {
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();
        // Get the IP Setup.
        List<IpSetup> ipSetupList = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());

        Map securityGroupMap = inspectionListingRequestDTO.getSecurityGroupMap();
        String allowIpUseCriteriaStatus = (String)securityGroupMap.get("securityGroupMap");
        List<GOperationStatus> gOperationStatusList = inspectionDAO.getGOperationStatus(inspectionListingRequestDTO.getBusinessUnit(), allowIpUseCriteriaStatus);
        
        List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList( inspectionListingRequestDTO.getLoginId(),  inspectionListingRequestDTO.getBusinessUnit());
       
        return inspectionResponseDTO;
    }
}
