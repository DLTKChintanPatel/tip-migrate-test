// LINT_TAG 1A134FB73B5ABCCBE07981CBDBAAEDADFF7AA75B3C8C5D303381AD3C347994A6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GFindingCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class FindingCodeUpdateResponseDTO extends BaseDTO {
    private GFindingCodes findingCode;

    public GFindingCodes getFindingCode() {
        return findingCode;
    }

    public void setFindingCode(GFindingCodes findingCode) {
        this.findingCode = findingCode;
    }
}
