// LINT_TAG 281C303EB896698771CD3B9AF7114C91DD9523FEEFB77D6D7A0DD53B62485197
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class UpdatePersonnelToSkillRecordsResponseDTO extends BaseDTO {
    private List<String> failedToUpdatePersonnelIdList;

    public List<String> getFailedToUpdatePersonnelIdList() {
        return failedToUpdatePersonnelIdList;
    }

    public void setFailedToUpdatePersonnelIdList(List<String> failedToUpdatePersonnelIdList) {
        this.failedToUpdatePersonnelIdList = failedToUpdatePersonnelIdList;
    }
}
