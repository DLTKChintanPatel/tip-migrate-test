// LINT_TAG 3AF4AC3623BB941EB32A6FB310FF70AA4E1B0F647D208B842DC36DDA061DC668
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcSession;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SpcSessionUpdateRequestDTO extends BaseRequestDTO {
    private SpcSession spcSession;
    private boolean isNew;

    public SpcSession getSpcSession() {
        return spcSession;
    }

    public void setSpcSession(SpcSession spcSession) {
        this.spcSession = spcSession;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
