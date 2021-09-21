// LINT_TAG 8ABB77ECA27B3C030405CD75AE5BAABAEB6D65031A3FF67A60A9875E422B65D5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.EventPartNumberRelDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class GetEventPartNumberRelListResponseDTO extends BaseDTO {

    private List<EventPartNumberRelDTO> eventPartNumberRelList;

    public List<EventPartNumberRelDTO> getEventPartNumberRelList() {
        return eventPartNumberRelList;
    }

    public void setEventPartNumberRelList(List<EventPartNumberRelDTO> eventPartNumberRelList) {
        this.eventPartNumberRelList = eventPartNumberRelList;
    }
}
