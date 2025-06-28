package com.tiptech.tipqadatamodel.dto;

public class ReceiverAutomationStatus {

    private boolean receiverAutomated;
    private boolean continueAutomation;

    public boolean isReceiverAutomated() {
        return receiverAutomated;
    }

    public void setReceiverAutomated(boolean receiverAutomated) {
        this.receiverAutomated = receiverAutomated;
    }

    public boolean isContinueAutomation() {
        return continueAutomation;
    }

    public void setContinueAutomation(boolean continueAutomation) {
        this.continueAutomation = continueAutomation;
    }
}
