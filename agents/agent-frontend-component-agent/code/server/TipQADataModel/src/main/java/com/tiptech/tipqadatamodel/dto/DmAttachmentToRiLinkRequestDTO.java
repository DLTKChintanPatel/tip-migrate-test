// LINT_TAG 95E0425947E4AE3B3498E59BC79C075B3F067DCBD5F2B059CB4D348052C5B759
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;

public class DmAttachmentToRiLinkRequestDTO extends BaseRequestDTO {
    private long risn;
    private DmDocument dmDocument;

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }
}
