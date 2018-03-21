/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ValidateUserSkillsResponseDTO extends BaseDTO{
    private boolean hasSkills;
    private boolean clockOn;
    private GOperation operationRecord;
    private List<UserSkillLevelAccessInfo> userRequiredSkillLevelAccessInfo;

    public boolean isClockOn() {
        return clockOn;
    }

    public void setClockOn(boolean clockOn) {
        this.clockOn = clockOn;
    }
    
    public boolean isHasSkills() {
        return hasSkills;
    }

    public void setHasSkills(boolean hasSkills) {
        this.hasSkills = hasSkills;
    }

    public GOperation getOperationRecord() {
        return operationRecord;
    }

    public void setOperationRecord(GOperation operationRecord) {
        this.operationRecord = operationRecord;
    }

    public List<UserSkillLevelAccessInfo> getUserRequiredSkillLevelAccessInfo() {
        return userRequiredSkillLevelAccessInfo;
    }

    public void setUserRequiredSkillLevelAccessInfo(List<UserSkillLevelAccessInfo> userRequiredSkillLevelAccessInfo) {
        this.userRequiredSkillLevelAccessInfo = userRequiredSkillLevelAccessInfo;
    }

    

    
    
}
