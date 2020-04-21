// LINT_TAG 31D2458CB804BF9CF21F7DEEE41882E876CE10D9C719953129D4DEE7B7921F3B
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
