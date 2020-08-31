// LINT_TAG 6435B23946A1948AEBB5ABF599FEB56550993BBA0935239AC3252267C3164914

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class TmPersonnelMasterSaveUpdateDTO extends BaseRequestDTO{
    private TmPersonnelDTO tmPersonnelDTO;
    private boolean isNew;
    private boolean userAcceptedWarnings;

    public boolean isUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(boolean userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public TmPersonnelDTO getTmPersonnelDTO() {
        return tmPersonnelDTO;
    }

    public void setTmPersonnelDTO(TmPersonnelDTO tmPersonnelDTO) {
        this.tmPersonnelDTO = tmPersonnelDTO;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
    
}
