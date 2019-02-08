// LINT_TAG 7121DC913C18B9CF0E76B7547CD03C365A149E37CCC3F48DE82F6B0D2CAB4FAB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class UpdateDmEscalationRequestDTO extends BaseRequestDTO{
    private DmDocument dmDocument;

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }
    
}
