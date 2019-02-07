// LINT_TAG 48CD513FB0B28836B526C7422BDD1C66F96412A690F3C6AAE2A8D613AC9D5A2D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.RiCriteriaDAO;
import com.tiptech.tipqadatamodel.dto.SkillLevelValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelValidationResponseDTO;
import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */

@Service( value = "SkillValidationService" )
@Scope( "singleton" )
public class SkillValidationService {
    
    @Autowired
    private RiCriteriaDAO riCriteriaDAO;
    
    @Autowired
    private CriteriaDAO criteriaDAO;
        
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public SkillLevelValidationResponseDTO getSkillLevelValidation(SkillLevelValidationRequestDTO req) throws SQLException{
        SkillLevelValidationResponseDTO response = new SkillLevelValidationResponseDTO();
        List<UserSkillLevelAccessInfo> skillList = new ArrayList<>();
        switch(req.getValueType())
        {
            case "riCriteria":
                skillList = riCriteriaSkillValidation(req.getValueSn(), req.getValue(), req.getBusinessUnit());
                break;
            case "ipCriteria":
                skillList = ipCriteriaSkillValidation(req.getValueSn(), req.getValue(), req.getBusinessUnit());
                break;
            default:
                response.setMessage("NO_VALID_TYPE");
        }
        if(StringHelper.isNullorEmpty(response.getMessage())){
            response.setSkillList(skillList);
        }
        return response;
    }
    
    private List<UserSkillLevelAccessInfo> riCriteriaSkillValidation(Long valueSn, String value, String businessUnit) throws SQLException{
        List<UserSkillLevelAccessInfo> skillList = riCriteriaDAO.getRequiredSkillLevelList(value, valueSn, businessUnitService.getChildrenOrParentBusinessUnits(businessUnit), userInfo.getLoginId());
        return skillList;
    }
    
    private List<UserSkillLevelAccessInfo> ipCriteriaSkillValidation(Long valueSn, String value, String businessUnit) throws SQLException{
        List<UserSkillLevelAccessInfo> skillList = criteriaDAO.getIpRequiredSkillLevelList(value, valueSn, businessUnitService.getChildrenOrParentBusinessUnits(businessUnit), userInfo.getLoginId());
        return skillList;
    }
    
}
