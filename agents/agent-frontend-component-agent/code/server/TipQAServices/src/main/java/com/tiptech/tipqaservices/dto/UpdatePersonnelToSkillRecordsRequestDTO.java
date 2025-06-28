// LINT_TAG 9FCEA606B7EF3554D372DC7C8945D1C3D2AF5BE0BBCF93FE05567E0BFA855035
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
