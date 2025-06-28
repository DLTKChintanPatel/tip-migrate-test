// LINT_TAG 6D156E15D458FE8703625A0E0E0F6EE215FB984302D77D117C54CAF8D67365AD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GFindingCodes;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FindingCodeUpdateRequestDTO extends BaseRequestDTO {
    private GFindingCodes findingCode;
    private boolean isNew;

    public GFindingCodes getFindingCode() {
        return findingCode;
    }

    public void setFindingCode(GFindingCodes findingCode) {
        this.findingCode = findingCode;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
