package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SaveGSkillLevelOverrideRequestDTO extends BaseRequestDTO {

    GSkillLevelOverride skillLevelOverride;
    MemoRequestDTO memoRequest;

    public GSkillLevelOverride getSkillLevelOverride() {
        return skillLevelOverride;
    }

    public void setSkillLevelOverride(GSkillLevelOverride skillLevelOverride) {
        this.skillLevelOverride = skillLevelOverride;
    }

    public MemoRequestDTO getMemoRequest() {
        return memoRequest;
    }

    public void setMemoRequest(MemoRequestDTO memoRequest) {
        this.memoRequest = memoRequest;
    }
}
