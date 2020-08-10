// LINT_TAG A1653F079B62C8250367DC5B80A17197A41AD22A2B82862EE6074D0A33547F28
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassScheduleDTO;

public class UpdatePersonnelToSkillRecordsRequestDTO extends BaseRequestDTO {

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
