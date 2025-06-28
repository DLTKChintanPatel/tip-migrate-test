package com.tiptech.tipqaservices.dto;

import java.util.List;

public class OperationCustomPopup {
    private String enablePopup;
    private String popupDescription;
    private long revision;
    private List<OperationCustomPopupField> numericFields;
    private List<OperationCustomPopupField> textFields;

    public String getEnablePopup() {
        return enablePopup;
    }

    public void setEnablePopup(String enablePopup) {
        this.enablePopup = enablePopup;
    }

    public String getPopupDescription() {
        return popupDescription;
    }

    public void setPopupDescription(String popupDescription) {
        this.popupDescription = popupDescription;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public List<OperationCustomPopupField> getNumericFields() {
        return numericFields;
    }

    public void setNumericFields(List<OperationCustomPopupField> numericFields) {
        this.numericFields = numericFields;
    }

    public List<OperationCustomPopupField> getTextFields() {
        return textFields;
    }

    public void setTextFields(List<OperationCustomPopupField> textFields) {
        this.textFields = textFields;
    }
    
    
}
