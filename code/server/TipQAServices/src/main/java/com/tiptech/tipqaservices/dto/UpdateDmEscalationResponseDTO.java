// LINT_TAG 28AB2DC5254FAF749E983B01A693921885B13E5BAEBFE7F15D6FEC19B868F72B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class UpdateDmEscalationResponseDTO extends BaseDTO{
    private DmDocument dmDocument;

    public UpdateDmEscalationResponseDTO() {
    }

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }
    
}
