// LINT_TAG 4AD56A8CD0B6FE10B2DC2BC03BA24F8CD5B79CB5939F4183303CA74A828A8BB1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnLogEvent;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class LogEventUpdateResponseDTO extends BaseDTO{
    private SnLogEvent logEvent;

    public SnLogEvent getLogEvent() {
        return logEvent;
    }

    public void setLogEvent(SnLogEvent logEvent) {
        this.logEvent = logEvent;
    }
}
