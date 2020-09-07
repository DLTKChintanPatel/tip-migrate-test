// LINT_TAG 748B45B94E4BF1393558D748F72CDCBFFD056F9EEF6C6303F2EEF17AC7F55884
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
