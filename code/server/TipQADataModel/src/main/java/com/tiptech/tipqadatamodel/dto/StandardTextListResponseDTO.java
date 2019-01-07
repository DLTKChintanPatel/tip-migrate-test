// LINT_TAG 632A7EC746D06C9465193DF7CF337C6CC00A7B2AEB9F36C34119FFDA321A4CF8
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
