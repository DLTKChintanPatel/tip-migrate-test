// LINT_TAG 7A19BE880DB57913B9534B69B41A3ED35AC8711A021D22E01721577349B93318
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
