// LINT_TAG 479DEDB3A9A6D74FA210C902EE25A06EC78C0E614292913E228CE396118594AE
package com.tiptech.tipqadatamodel.dto;


import com.tiptech.tipqadatamodel.domain.StgBase;

public class InterfaceAgentNotificationDTO extends StgBase {
    private String recordIdentifier;

    public String getRecordIdentifier() {
        return recordIdentifier;
    }

    public void setRecordIdentifier(String recordIdentifier) {
        this.recordIdentifier = recordIdentifier;
    }
}
