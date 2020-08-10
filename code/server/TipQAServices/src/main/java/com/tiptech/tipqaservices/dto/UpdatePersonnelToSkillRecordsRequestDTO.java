// LINT_TAG 9EFE4DCB694EBECA049FFAD223C4620E269F35F9B09011940CFB190264957D98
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
