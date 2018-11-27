// LINT_TAG DC95BCB93C8E48DF2A5EB09ACDFD54D2DDF17146FCF1D6D551B5A09EA10D5178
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
