// LINT_TAG 26355E3560D857D4CBB580DB2B96F908C3C21B58966B3DC143F24B354459AD14
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnEvent;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author tab
 */
public class EventResponseDTO extends BaseDTO{
    private SnEvent event;

    public SnEvent getEvent() {
        return event;
    }

    public void setEvent(SnEvent event) {
        this.event = event;
    }
}
