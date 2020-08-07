// LINT_TAG 80BF6408C49CBD04C2B7F29D05021FD6CFBB134AAF2217F3D23AC1A210F5AD8D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassScheduleDTO;

public class UpdatePersonnelToSkillRecordsRequestDTO extends BaseDTO {

    private TmClassScheduleDTO tmClassScheduleDTO;
    private String reasonModified;

    public TmClassScheduleDTO getTmClassScheduleDTO() {
        return tmClassScheduleDTO;
    }

    public void setTmClassScheduleDTO(TmClassScheduleDTO tmClassScheduleDTO) {
        this.tmClassScheduleDTO = tmClassScheduleDTO;
    }

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
    }
}
