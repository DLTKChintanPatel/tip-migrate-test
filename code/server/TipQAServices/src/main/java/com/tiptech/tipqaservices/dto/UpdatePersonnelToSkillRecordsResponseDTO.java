// LINT_TAG 437D3398A6C450047406F99D76845A3A6B7C99613D0FB8F9276FA0CFBCD42E9F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassScheduleDTO;

import java.util.List;

public class UpdatePersonnelToSkillRecordsResponseDTO extends BaseDTO {
    private List<String> failedToUpdatePersonnelIdList;
    private TmClassScheduleDTO tmClassScheduleDTO;

    public List<String> getFailedToUpdatePersonnelIdList() {
        return failedToUpdatePersonnelIdList;
    }

    public void setFailedToUpdatePersonnelIdList(List<String> failedToUpdatePersonnelIdList) {
        this.failedToUpdatePersonnelIdList = failedToUpdatePersonnelIdList;
    }

    public TmClassScheduleDTO getTmClassScheduleDTO() {
        return tmClassScheduleDTO;
    }

    public void setTmClassScheduleDTO(TmClassScheduleDTO tmClassScheduleDTO) {
        this.tmClassScheduleDTO = tmClassScheduleDTO;
    }
}
