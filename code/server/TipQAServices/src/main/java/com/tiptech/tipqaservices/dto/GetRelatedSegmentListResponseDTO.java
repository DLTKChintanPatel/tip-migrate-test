// LINT_TAG 3D618893102D296902C42C959079EC7424C81FFDCFD9453FB050F43FC4C35C32
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterRelSegmentDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class GetRelatedSegmentListResponseDTO extends BaseDTO {

    private List<ItemMasterRelSegmentDTO> relatedSegmentList;

    public List<ItemMasterRelSegmentDTO> getRelatedSegmentList() {
        return relatedSegmentList;
    }

    public void setRelatedSegmentList(List<ItemMasterRelSegmentDTO> relatedSegmentList) {
        this.relatedSegmentList = relatedSegmentList;
    }
}
