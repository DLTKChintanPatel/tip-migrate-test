// LINT_TAG C6DD5C124FA2ECE56388F83D1B540A317CE6C4C02DFAF09374B11F1FD1FFC6A3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnEvent;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class EventUpdateRequestDTO extends BaseRequestDTO{
    private SnEvent event;
    private Boolean isNew;

    public SnEvent getEvent() {
        return event;
    }

    public void setEvent(SnEvent event) {
        this.event = event;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }

}
