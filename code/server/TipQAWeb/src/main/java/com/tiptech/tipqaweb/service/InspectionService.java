package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.dto.SpecificCriteriaDTO;
import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionResponseDTO;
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

        if ("T".equals(ipSetup.getReqCritApproval())) {
            List<SpecificCriteriaDTO> specificCriteriaDTOList = inspectionDAO.getHistCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getLotQty(), inspectionListingRequestDTO.getBusinessUnit(), /*add partnumber here */ inspectionListingRequestDTO.getOperation(), /*add customerNumber here*/ inspectionListingRequestDTO.getStepOrder(), inspectionListingRequestDTO.getSubStepOrder(), /* add partRevision here*/ /* add host organization here*/ inspectionListingRequestDTO.getMasterBusinessUnit(), inspectionListingRequestDTO.getLoginId(), ipSetup.getReqCritApproval(), ipSetup.getDfltKeyValue());
        } else {
            List<SpecificCriteriaDTO> specificCriteriaDTOList = inspectionDAO.getCriteria(inspectionListingRequestDTO.getProcessCodes(), inspectionListingRequestDTO.getLotQty(), inspectionListingRequestDTO.getBusinessUnit(), /*add partnumber here */ inspectionListingRequestDTO.getOperation(), /*add customerNumber here*/ inspectionListingRequestDTO.getStepOrder(), inspectionListingRequestDTO.getSubStepOrder(), /* add partRevision here*/ /* add host organization here*/ inspectionListingRequestDTO.getMasterBusinessUnit(), inspectionListingRequestDTO.getLoginId(), ipSetup.getReqCritApproval(), ipSetup.getDfltKeyValue());
        }

        return inspectionResponseDTO;
    }
}
