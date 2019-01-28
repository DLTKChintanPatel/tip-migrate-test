package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class SaveClassSchedulingRequestDTO extends BaseRequestDTO{
    private TmClassScheduleDTO tmClassScheduleDTO;
    private boolean isNew;
    private boolean isClassUpdated;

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

    public boolean isIsClassUpdated() {
        return isClassUpdated;
    }

    public void setIsClassUpdated(boolean isClassUpdated) {
        this.isClassUpdated = isClassUpdated;
    }

}
