// LINT_TAG 1201723D6E2A54D01BB77F0BEFD7BB1A1B12FD8CBED9EAA10F97D86EF3807817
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
    private boolean disableReverseButton;
    private boolean eligibleForPerformingReverse;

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

    public boolean isDisableReverseButton() {
        return disableReverseButton;
    }

    public void setDisableReverseButton(boolean disableReverseButton) {
        this.disableReverseButton = disableReverseButton;
    }

    public boolean isEligibleForPerformingReverse() {
        return eligibleForPerformingReverse;
    }

    public void setEligibleForPerformingReverse(boolean eligibleForPerformingReverse) {
        this.eligibleForPerformingReverse = eligibleForPerformingReverse;
    }
}
