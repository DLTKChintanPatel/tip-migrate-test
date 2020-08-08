// LINT_TAG 396A99BC2A421EC800A358F349DF0B28A21403A219E27586B397C987B7A4A88C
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
