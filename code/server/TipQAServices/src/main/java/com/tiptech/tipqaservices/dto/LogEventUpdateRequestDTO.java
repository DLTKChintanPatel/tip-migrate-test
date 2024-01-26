// LINT_TAG 7955AD7255E8E61BA32A5A51E876D59D0FDC2D3479FD10394E242DF459CA175E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnLogEvent;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class LogEventUpdateRequestDTO extends BaseRequestDTO{
    private SnLogEvent logEvent;
    private Boolean isNew;

    public SnLogEvent getLogEvent() {
        return logEvent;
    }

    public void setLogEvent(SnLogEvent logEvent) {
        this.logEvent = logEvent;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }

}
