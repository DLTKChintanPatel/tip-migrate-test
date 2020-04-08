// LINT_TAG 621F5D3C69E2B8A4889E5DAA5E84F8D58BFF91CD146D689B3EBDC5EBA2CC7072
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardText;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class StandardTextListResponseDTO extends BaseDTO{
    private List<GStandardText> standardTextList = new ArrayList<GStandardText>();

    public List<GStandardText> getStandardTextList() {
        return standardTextList;
    }

    public void setStandardTextList(List<GStandardText> standardTextList) {
        this.standardTextList = standardTextList;
    }

    public void addStandardText(GStandardText gStandardText) {
        this.standardTextList.add(gStandardText);
    }
}
