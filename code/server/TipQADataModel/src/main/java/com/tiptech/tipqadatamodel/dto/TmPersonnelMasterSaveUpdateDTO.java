// LINT_TAG 411F6F5E284953FCA3DE9208E3B5D2AC873372F8E5D50D64C599D24AAC0CDA58

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class TmPersonnelMasterSaveUpdateDTO extends BaseRequestDTO{
    private TmPersonnelDTO tmPersonnelDTO;
    private boolean isNew;
    private boolean userAcceptedWarnings;
    private boolean bypassValidation;
    private Boolean isDeleteLoginIdRecords;
    private Boolean isNewBuRecord;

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

    public boolean isBypassValidation() {
        return bypassValidation;
    }

    public void setBypassValidation(boolean bypassValidation) {
        this.bypassValidation = bypassValidation;
    }

    public Boolean isDeleteLoginIdRecords() {
        return isDeleteLoginIdRecords;
    }

    public void setIsDeleteLoginIdRecords(Boolean deleteLoginIdRecords) {
        isDeleteLoginIdRecords = deleteLoginIdRecords;
    }
    
    public Boolean isIsNewBuRecord() {
        return isNewBuRecord;
    }
    
    public void setIsNewBuRecord(Boolean newBuRecord) {
        isNewBuRecord = newBuRecord;
    }
}
