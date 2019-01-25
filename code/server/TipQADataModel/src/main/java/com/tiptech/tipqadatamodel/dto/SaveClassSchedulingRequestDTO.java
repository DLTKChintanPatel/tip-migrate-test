package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class SaveClassSchedulingRequestDTO extends BaseRequestDTO{
    private TmClassScheduleDTO tmClassScheduleDTO;
    private boolean isNew;

    public TmClassScheduleDTO getTmClassScheduleDTO() {
        return tmClassScheduleDTO;
    }

    public void setTmClassScheduleDTO(TmClassScheduleDTO tmClassScheduleDTO) {
        this.tmClassScheduleDTO = tmClassScheduleDTO;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

}
