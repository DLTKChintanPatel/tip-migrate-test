// LINT_TAG 79129DCD19295A816D6EEAABB66358890D8C5655BBC2DC6D47CEE6772CFCD08F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class FracasIdentifierResponseDTO extends BaseDTO {

    private GFracasIdentifier gFracasIdentier;

    public FracasIdentifierResponseDTO() {
    }

    public GFracasIdentifier getgFracasIdentier() {
        return gFracasIdentier;
    }

    public void setgFracasIdentier(GFracasIdentifier gFracasIdentier) {
        this.gFracasIdentier = gFracasIdentier;
    }

}
