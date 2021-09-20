// LINT_TAG A713E92E438C3028DE1EAD9ECAD8D5263ECFCCD5E8ADF178AFA944A46C6F40CF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnEvent;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class EventListResponseDTO extends BaseDTO{
    private List<SnEvent> eventList;

    public List<SnEvent> getEventList() {
        return eventList;
    }

    public void setEventList(List<SnEvent> eventList) {
        this.eventList = eventList;
    }
}
