// LINT_TAG FC5173A4EEF8532A75496BE6DF2D2C1F048D352610A346D10F4BE71BE46CDD33
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class TcBOMResponseDTO extends BaseDTO {
    private SnBomUpper upperLevel;
    private List<SnBomLower> lowerLevels = new ArrayList<>();

    public SnBomUpper getUpperLevel() {
        return upperLevel;
    }

    public void setUpperLevel(SnBomUpper upperLevel) {
        this.upperLevel = upperLevel;
    }

    public List<SnBomLower> getLowerLevels() {
        return lowerLevels;
    }

    public void setLowerLevels(List<SnBomLower> lowerLevels) {
        this.lowerLevels = lowerLevels;
    }
    
    public void addLowerLevels(SnBomLower lowerLevels) {
        this.lowerLevels.add(lowerLevels);
    }
}
