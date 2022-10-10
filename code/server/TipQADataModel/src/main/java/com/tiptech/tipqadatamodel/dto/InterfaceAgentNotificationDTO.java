// LINT_TAG B764B1B68CCFCFB15C6FABD0F502BABA795C0B8AE2B6E62BB8E9FA5A1C3E2ADF
package com.tiptech.tipqadatamodel.dto;


import com.tiptech.tipqadatamodel.domain.StgBase;

public class InterfaceAgentNotificationDTO extends StgBase {
    private String recordIdentifier;
    private boolean ignoreRecordStatus;

    public String getRecordIdentifier() {
        return recordIdentifier;
    }

    public void setRecordIdentifier(String recordIdentifier) {
        this.recordIdentifier = recordIdentifier;
    }

    public boolean isIgnoreRecordStatus() {
        return ignoreRecordStatus;
    }

    public void setIgnoreRecordStatus(boolean ignoreRecordStatus) {
        this.ignoreRecordStatus = ignoreRecordStatus;
    }
}
