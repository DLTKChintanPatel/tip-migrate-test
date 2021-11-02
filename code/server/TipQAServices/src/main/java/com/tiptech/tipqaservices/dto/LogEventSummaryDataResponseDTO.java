// LINT_TAG 8A5C7ED568CF8772896A66DBCA5672301C5864A6E787AF3E591B579D2CF41573
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GUiElementsDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterRelSegmentDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class LogEventSummaryDataResponseDTO extends BaseDTO{
    private List<SnCustomData> customDataSegments;
    private List<GUiElementsDTO> gUiElementsList;
    private List<ItemMasterRelSegmentDTO> relSegmentList;

    public List<SnCustomData> getCustomDataSegments() {
        return customDataSegments;
    }

    public void setCustomDataSegments(List<SnCustomData> customDataSegments) {
        this.customDataSegments = customDataSegments;
    }

    public List<GUiElementsDTO> getgUiElementsList() {
        return gUiElementsList;
    }

    public void setgUiElementsList(List<GUiElementsDTO> gUiElementsList) {
        this.gUiElementsList = gUiElementsList;
    }

    public List<ItemMasterRelSegmentDTO> getRelSegmentList() {
        return relSegmentList;
    }

    public void setRelSegmentList(List<ItemMasterRelSegmentDTO> relSegmentList) {
        this.relSegmentList = relSegmentList;
    }
}
