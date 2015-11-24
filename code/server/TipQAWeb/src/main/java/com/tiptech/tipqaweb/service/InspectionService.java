package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.dto.SpecificCriteriaDTO;
import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionResponseDTO;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class InspectionService {

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    UserService userService;
    
    @Autowired
    WorkOrderDAO workOrderDAO;

    public InspectionResponseDTO getInspectionDTO(InspectionListingRequestDTO inspectionListingRequestDTO) throws Exception {
        InspectionResponseDTO inspectionResponseDTO = new InspectionResponseDTO();

        // Populate values from request dto.
        BeanUtils.copyProperties(inspectionResponseDTO, inspectionListingRequestDTO);

        // Get the IP Setup.
        IpSetup ipSetup = inspectionDAO.getIpSetup(inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setIpSetup(ipSetup);

        Map securityGroupMap = inspectionListingRequestDTO.getSecurityGroupMap();
        String allowIpUseCriteriaStatus = (String) securityGroupMap.get("securityGroupMap");
        List<GOperationStatus> gOperationStatusList = inspectionDAO.getGOperationStatus(inspectionListingRequestDTO.getBusinessUnit(), allowIpUseCriteriaStatus);
        inspectionResponseDTO.setgOperationStatusList(gOperationStatusList);

        List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(inspectionListingRequestDTO.getLoginId(), inspectionListingRequestDTO.getBusinessUnit());
        inspectionResponseDTO.setgSkillsToEmpList(gSkillsToEmpList);

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(inspectionListingRequestDTO.getOrderNum(), inspectionListingRequestDTO.getBusinessUnit());
        
        List<SpecificCriteriaDTO> specificCriteriaDTOList = inspectionDAO.getCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getLotQty(), inspectionListingRequestDTO.getBusinessUnit(), gWorkOrders.getPartNumber(), inspectionListingRequestDTO.getOperation(), gWorkOrders.getCustomerId(), inspectionListingRequestDTO.getStepOrder(), inspectionListingRequestDTO.getSubStepOrder(), gWorkOrders.getPartRevision(), gWorkOrders.getHostOrganization(), inspectionListingRequestDTO.getMasterBusinessUnit(), inspectionListingRequestDTO.getLoginId(), ipSetup.getReqCritApproval(), ipSetup.getDfltKeyValue());

        specificCriteriaDTOList = filterCriteria(specificCriteriaDTOList);
        
        return inspectionResponseDTO;
    }
    
    private List<SpecificCriteriaDTO> filterCriteria(List<SpecificCriteriaDTO> specificCriteriaDTOList) {
        for (SpecificCriteriaDTO specificCriteriaDTO: specificCriteriaDTOList) {
            boolean loadThis = false;
            //TODO: RJH - RESUME HERE if (("S".equals(specificCriteriaDTO.getPeriodType()) && (specificCriteriaDTO. > new Date())));
        }
        
        return specificCriteriaDTOList;
    }
}
