// LINT_TAG B59C7884A74F0F4F31A40327C7A562A92E1E5BD553946728669334539E17BA02
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class SaveClassSchedulingRequestDTO extends BaseRequestDTO{
    private TmClassScheduleDTO tmClassScheduleDTO;
    private boolean isNew;
    private Boolean isDeleting;
    private boolean isClassUpdated;
    private String isClassPurposeRevised;
    private String isInstCommentsRevised;
    private boolean userAcceptedWarnings;

    public boolean isUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(boolean userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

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

    public Boolean getIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(Boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
    
    

}
