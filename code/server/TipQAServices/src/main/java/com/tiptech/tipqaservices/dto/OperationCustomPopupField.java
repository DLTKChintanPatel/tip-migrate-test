package com.tiptech.tipqaservices.dto;

public class OperationCustomPopupField {

    private long row;
    private String enableStatus;
    private String label;

    public OperationCustomPopupField(){}

    public OperationCustomPopupField(String enableStatus, String label, long row){
        this.enableStatus = enableStatus;
        this.label = label;
        this.row = row;
    }
    
    public long getRow() {
        return row;
    }

    public void setRow(long row) {
        this.row = row;
    }

    public String getEnableStatus() {
        return enableStatus;
    }

    public void setEnableStatus(String enableStatus) {
        this.enableStatus = enableStatus;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

}
