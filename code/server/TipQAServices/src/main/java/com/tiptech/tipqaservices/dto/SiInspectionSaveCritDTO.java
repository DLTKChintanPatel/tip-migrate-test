package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;

/**
 *
 * @author Anand
 */
public class SiInspectionSaveCritDTO extends SourceInspectionCriteriaDTO{
    
    private boolean isNewCriteriaRow;
    private boolean isNewMeasurement;
    private boolean isTextRevised;
    private boolean isBlankInstRevised;
    private boolean isSuppressedCriteriaClearing;

    public boolean isIsNewCriteriaRow() {
        return isNewCriteriaRow;
    }

    public void setIsNewCriteriaRow(boolean isNewCriteriaRow) {
        this.isNewCriteriaRow = isNewCriteriaRow;
    }

    public boolean isIsNewMeasurement() {
        return isNewMeasurement;
    }

    public void setIsNewMeasurement(boolean isNewMeasurement) {
        this.isNewMeasurement = isNewMeasurement;
    }

    public boolean isIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(boolean isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public boolean isIsBlankInstRevised() {
        return isBlankInstRevised;
    }

    public void setIsBlankInstRevised(boolean isBlankInstRevised) {
        this.isBlankInstRevised = isBlankInstRevised;
    }

    public boolean isIsSuppressedCriteriaClearing() {
        return isSuppressedCriteriaClearing;
    }

    public void setIsSuppressedCriteriaClearing(boolean isSuppressedCriteriaClearing) {
        this.isSuppressedCriteriaClearing = isSuppressedCriteriaClearing;
    }
    
}
