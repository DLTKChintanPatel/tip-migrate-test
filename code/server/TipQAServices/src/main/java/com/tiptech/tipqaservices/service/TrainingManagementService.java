// LINT_TAG BCAD366B14554BD46C2E5EE45E9CAE2EE6E8A9E89091D07F31AD8CB25B629739
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqaservices.dto.InspSkillLevelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionSkillLevelResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */


@Service(value = "TrainingManagementService")
@Scope("singleton")
public class TrainingManagementService {
        
    final static Logger logger = LogManager.getLogger(TrainingManagementService.class);
    
    @Autowired
    private GInspSkillLevelDAO inspSkillLevelDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public InspectionSkillLevelResponseDTO getInspSkillLevelQueryResult(InspSkillLevelQueryRequestDTO req){
        InspectionSkillLevelResponseDTO response = new InspectionSkillLevelResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GInspSkillLevel> skillLevelList =  inspSkillLevelDAO.getSkillLevelQueryResult(buList, req.getPreSkillLevel(), req.getSkillLevel(), req.getSkillDesc(), req.getAppliesToAm(), req.getAppliesToCa(), req.getAppliesToGt(), req.getAppliesToIp(), req.getAppliesToRi(), req.getAppliesToSn(), req.getAppliesToTm(), req.getAppliesToNc(), req.getrStatus());
        response.setgInspSkillLevel(skillLevelList);
        return response;
    }
}
