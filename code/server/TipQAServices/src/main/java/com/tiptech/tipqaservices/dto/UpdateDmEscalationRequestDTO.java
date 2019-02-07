// LINT_TAG 856391598D5131642C6F6F1069341F6942039330953AA3AE0B8AF4E5003F98F1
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
