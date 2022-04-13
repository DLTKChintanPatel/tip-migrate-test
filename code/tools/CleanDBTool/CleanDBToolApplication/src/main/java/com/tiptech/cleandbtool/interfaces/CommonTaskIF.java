package com.tiptech.cleandbtool.interfaces;

public interface CommonTaskIF {
    public void updateDetailsLogScreen(String logText);
    public void processFinished();
    public void updateBeforeProcess(String partNumber, String businessUnit, String module);
    public void updateAfterProcess(boolean isCompleted, String moduleName, String elapsedTime);
}
