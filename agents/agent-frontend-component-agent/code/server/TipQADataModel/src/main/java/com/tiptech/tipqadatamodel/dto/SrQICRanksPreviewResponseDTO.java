// LINT_TAG 1E6B68A44F4560A5EB72221555468831BD6BF946D62F04E303C00D9F2A35055E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class SrQICRanksPreviewResponseDTO extends BaseDTO {
    private List<SrQICRanksPreviewDTO> srQICRanksList;
    private boolean newPreview;

    public boolean isNewPreview() {
        return newPreview;
    }

    public void setNewPreview(boolean newPreview) {
        this.newPreview = newPreview;
    }

    public List<SrQICRanksPreviewDTO> getSrQICRanksList() {
        return srQICRanksList;
    }

    public void setSrQICRanksList(List<SrQICRanksPreviewDTO> srQICRanksList) {
        this.srQICRanksList = srQICRanksList;
    }
}
