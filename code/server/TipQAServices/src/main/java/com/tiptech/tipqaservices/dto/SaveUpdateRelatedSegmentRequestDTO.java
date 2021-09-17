// LINT_TAG B4ECBC7F1435FD3EFCEFDF6BAAA84F6A7AF581DEF1F5983D19CEA7F874A4E2B9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterRelSegment;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class SaveUpdateRelatedSegmentRequestDTO extends BaseRequestDTO {

    private String partNumber;
    private List<GItemMasterRelSegment> relatedSegmentList;

    public SaveUpdateRelatedSegmentRequestDTO() {
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public List<GItemMasterRelSegment> getRelatedSegmentList() {
        return relatedSegmentList;
    }

    public void setRelatedSegmentList(List<GItemMasterRelSegment> relatedSegmentList) {
        this.relatedSegmentList = relatedSegmentList;
    }
}
