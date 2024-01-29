// LINT_TAG 900962D9DBF0A53D200CF93DCE48AD0B550B9D48CE6F941F148B1986D58C282E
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
