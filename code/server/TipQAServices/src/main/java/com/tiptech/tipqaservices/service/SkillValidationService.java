// LINT_TAG 7D262D5F3300B0E2FA8354B950617D20D0F7A9BC82420ABCB2B48A7D11082ACF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.GtCriteriaDAO;
import com.tiptech.tipqadatamodel.dao.RiCriteriaDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelValidationResponseDTO;
import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GSkillLevelOverrideListResponseDTO;
import com.tiptech.tipqaservices.dto.SkillLevelOverrideDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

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
    private GtCriteriaDAO gtCriteriaDAO;
        
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private MemoService memoService;

    @Autowired
    private ShopFloorDAO shopFloorDao;

    @Autowired
    private UtilDAO utilDAO;
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GInspSkillLevelDAO inspSkillLevelDAO;
    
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
            case "gtCriteria":
                skillList = gtCriteriaSkillValidation(req.getValueSn(), req.getValue(), req.getBusinessUnit());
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
    
    private List<UserSkillLevelAccessInfo> gtCriteriaSkillValidation(Long valueSn, String value, String businessUnit) throws SQLException{
        List<UserSkillLevelAccessInfo> skillList = gtCriteriaDAO.getGtRequiredSkillLevelList(value, valueSn, businessUnitService.getChildrenOrParentBusinessUnits(businessUnit), userInfo.getLoginId());
        return skillList;
    }
    
    public BaseDTO saveSkillOverride(SkillLevelOverrideDTO overriddenSkill) throws SQLException {
        BaseDTO resp = new BaseDTO();
        if(overriddenSkill != null) {
            GSkillLevelOverride req = new GSkillLevelOverride();
            BeanUtils.copyProperties(overriddenSkill, req);
            req.setDateApproved(dateUtils.getCurrentUTCDate());
            if(!StringHelper.isNullorEmpty(overriddenSkill.getComments())) {
                String module = overriddenSkill.getModule() != null ? overriddenSkill.getModule() : "G";
                long mtsn = memoService.saveMemo(module, overriddenSkill.getBusinessUnit(), overriddenSkill.getComments(), new Long(0));
                req.setOverrideMtsn(mtsn);
            }
            riCriteriaDAO.saveObject(req);
        }
        return resp;
    }

    public GSkillLevelOverrideListResponseDTO checkSkillOverride(SkillLevelOverrideDTO req) throws SQLException {
        GSkillLevelOverrideListResponseDTO resp = new GSkillLevelOverrideListResponseDTO();
        if(req != null) {
            Date currentDate = utilDAO.getCurrentUTCDate();
            LocalDateTime localDateTime = currentDate.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();
            localDateTime = localDateTime.minusHours(6);
            Date currentDateMinusSixHours = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());
            List<GSkillLevelOverride> skillOverrides = shopFloorDao.getOverriddedSkillbyDate(req.getBusinessUnit(), req.getModLinkFrom(), req.getModLinkPk(), req.getOverriddenFor(), currentDateMinusSixHours);
            if (!skillOverrides.isEmpty()) {
                resp.setgSkillLevelOverrideList(skillOverrides);
            }
        }
        return resp;
    }

    public boolean checkSkillLevelActive(String skillLevel, String businessUnit) {
        try {
            List<String> businessUnitList=new ArrayList<>();
            businessUnitList.add(businessUnit);
            GInspSkillLevel inspSkillLevel =inspSkillLevelDAO.checkActiveSkillLevel(skillLevel,businessUnitList);
            boolean isActive=false;
            if(!isNull(inspSkillLevel)) {
                isActive=true;
            }
            return isActive;
        } catch (Exception e) {
            return false;
        }
    }

}
