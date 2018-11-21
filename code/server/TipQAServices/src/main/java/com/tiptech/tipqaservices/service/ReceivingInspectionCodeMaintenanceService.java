// LINT_TAG A0F94C16E21656189195B52B57B346ED22D97C0353A0AD98533BAD231BA40B86
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.GClassCodeDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLevelsDAO;
import com.tiptech.tipqadatamodel.dao.GSamplePlanDAO;
import com.tiptech.tipqadatamodel.dao.RiCommCritDAO;
import com.tiptech.tipqaservices.dto.RiCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiCriteriaDetailDropDownInfoResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service(value = "ReceivingInspectionCodeMaintenanceService")
@Scope("singleton")
public class ReceivingInspectionCodeMaintenanceService {
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;
    
    @Autowired
    private DefectLocationDAO defectLocationDAO;
    
    @Autowired
    private GSampleLevelsDAO gSampleLevelsDAO;
    
    @Autowired
    private GSamplePlanDAO gSamplePlanDAO;
    
    @Autowired
    private GClassCodeDAO gClassCodeDAO;
        
    @Autowired
    private UserInfo userInfo;
    
//    @Autowired
//    private UserInfo userInfo;
//    
//    @Autowired
//    private DateUtils dateUtils;
    
    @Autowired
    private RiCommCritDAO riCommCritDAO;
    
    public RiCommonCritListResponseDTO getRiCommonCriteriaQueryResult(RiCommonCritQueryRequestDTO request) {
        RiCommonCritListResponseDTO response = new RiCommonCritListResponseDTO();
        List<String> businessUnitList;
        if(request.isIncludeChildBu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setRiCommCritList(riCommCritDAO.getRiCommonCriteriaList(request.getCritCode(), request.getCritDesc(), request.getClassification(), request.getRevisedDateFrom(), request.getRevisedDateTo(), 
                request.getRevisedBy(), request.getSkillLevel(), request.getAccountabilityType(), businessUnitList));
        return response;
    }
    
    public RiCriteriaDetailDropDownInfoResponseDTO getRiCritDetailDropDownInfo(){
        RiCriteriaDetailDropDownInfoResponseDTO response = new RiCriteriaDetailDropDownInfoResponseDTO();
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        response.setClassCodeList(gClassCodeDAO.getClassCodeList(businessUnitList));
        response.setDefectLocationList(defectLocationDAO.getDefectLocations("RI", businessUnitList));
        response.setInspectionLevelList(gSampleLevelsDAO.getInspectionLevelList(userInfo.getBusinessUnit(),"",""));
        response.setMethodList(gSamplePlanDAO.getSamplePlanList(userInfo.getBusinessUnit(), "RI"));
        response.setSkillLevelList(gInspSkillLevelDAO.getInspSkillLevelList("", "", "", "", "", "T", businessUnitList));
        return response;
    }
}
