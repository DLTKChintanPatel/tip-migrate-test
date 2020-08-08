// LINT_TAG F35DAA46898B91634A8A819B316EB7DDEF06890568CCC6A9A994549B86289933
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
