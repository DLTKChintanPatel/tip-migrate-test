// LINT_TAG 4E03B454F7C354DAA27903107A3003DCB370CADC36FC4D63E01A2A05DA7EA15A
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
