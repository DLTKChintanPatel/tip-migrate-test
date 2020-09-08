// LINT_TAG 8C3608DFE959DB3F73CB7F19B74B7F84BB8F3ECD543CBA85A91EED15829A9EC3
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
