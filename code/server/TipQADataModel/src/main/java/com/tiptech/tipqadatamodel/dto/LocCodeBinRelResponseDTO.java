// LINT_TAG 6B647E0D7D3A9C812E201C3F2AE467D622DDC135A418D75839B4D78B187D2540
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class LocCodeBinRelResponseDTO extends BaseDTO{
    
    private List<LocCodeBinRelDTO> locToBinLocRel = new ArrayList<>();

    public List<LocCodeBinRelDTO> getLocToBinLocRel() {
        return locToBinLocRel;
    }

    public void setLocToBinLocRel(List<LocCodeBinRelDTO> locToBinLocRel) {
        this.locToBinLocRel = locToBinLocRel;
    }

    public void addLocToBinLocRel(LocCodeBinRelDTO locToBinLocRel) {
        this.locToBinLocRel.add(locToBinLocRel);
    }
}
