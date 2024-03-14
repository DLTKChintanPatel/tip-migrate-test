// LINT_TAG D87FD90BB0E706F44FD3305EDB9F316F670A8E73BDC232AE346FD7191B86181E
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
 * @author rs
 */
public class EventUpdateResponseDTO extends BaseDTO{
    private SnEvent event;

    public SnEvent getEvent() {
        return event;
    }

    public void setEvent(SnEvent event) {
        this.event = event;
    }
}
