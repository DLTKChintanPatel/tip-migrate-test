// LINT_TAG 307E6E8D2CF7D5DFDC660BA901DCA93577D0C23AEE0A9AC281288CAD7F438409
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class InspToLotQtySaveOrUpdateRequestDTO extends BaseRequestDTO{
    private GSampleLettersDTO sampleLetter;
    private String inspectionLevel;
    private boolean isNew;
    private boolean useHistory;

    public boolean isUseHistory() {
        return useHistory;
    }

    public void setUseHistory(boolean useHistory) {
        this.useHistory = useHistory;
    }

    public GSampleLettersDTO getSampleLetter() {
        return sampleLetter;
    }

    public void setSampleLetter(GSampleLettersDTO sampleLetter) {
        this.sampleLetter = sampleLetter;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
