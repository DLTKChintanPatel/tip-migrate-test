// LINT_TAG BF6EB1DF43FF5521C80EAC367B7D5F6861E6F27C913AD83422D3FDD2EAADEF59
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class SaveClassSchedulingRequestDTO extends BaseRequestDTO{
    private TmClassScheduleDTO tmClassScheduleDTO;
    private boolean isNew;
    private boolean isClassUpdated;
    private String isClassPurposeRevised;
    private String isInstCommentsRevised;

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

    public String getIsClassPurposeRevised() {
        return isClassPurposeRevised;
    }

    public void setIsClassPurposeRevised(String isClassPurposeRevised) {
        this.isClassPurposeRevised = isClassPurposeRevised;
    }

    public String getIsInstCommentsRevised() {
        return isInstCommentsRevised;
    }

    public void setIsInstCommentsRevised(String isInstCommentsRevised) {
        this.isInstCommentsRevised = isInstCommentsRevised;
    }
    
    

}
