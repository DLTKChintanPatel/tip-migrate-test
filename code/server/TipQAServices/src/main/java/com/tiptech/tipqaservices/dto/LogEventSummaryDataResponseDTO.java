// LINT_TAG 5199471771EBE6FEF1D7FED34786895F5AE44D3DC05861098C8E5408D30A2364
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GUiElementsDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class LogEventSummaryDataResponseDTO extends BaseDTO{
    private List<SnCustomData> customDataSegments;
    private List<GUiElementsDTO> gUiElementsList;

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
}
