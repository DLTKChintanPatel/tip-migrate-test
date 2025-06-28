// LINT_TAG 581E64F04AD79BBD9CC241E13960F1DACA28BA26639CD5F95C5A19A2D782797
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.EventSegmentRelDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class GetEventSegmentRelListResponseDTO extends BaseDTO {

    private List<EventSegmentRelDTO> eventSegmentRelList;

    public List<EventSegmentRelDTO> getEventSegmentRelList() {
        return eventSegmentRelList;
    }

    public void setEventSegmentRelList(List<EventSegmentRelDTO> eventSegmentRelList) {
        this.eventSegmentRelList = eventSegmentRelList;
    }
}
