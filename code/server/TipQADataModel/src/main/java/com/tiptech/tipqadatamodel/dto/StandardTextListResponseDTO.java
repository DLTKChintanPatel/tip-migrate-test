// LINT_TAG 8849A68D881466526682CD8F0CFB843C84C04D5189B2D17CECE68E2F21368DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardText;
import java.util.List;

/**
 *
 * @author rs
 */
public class StandardTextListResponseDTO extends BaseDTO{
    private List<GStandardText> standardTextList;

    public List<GStandardText> getStandardTextList() {
        return standardTextList;
    }

    public void setStandardTextList(List<GStandardText> standardTextList) {
        this.standardTextList = standardTextList;
    }
}
