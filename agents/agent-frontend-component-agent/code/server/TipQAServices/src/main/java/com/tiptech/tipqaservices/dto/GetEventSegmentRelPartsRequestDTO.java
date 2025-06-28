// LINT_TAG 658D28827771546E4A233AD3324D416A37939A0D69A7483F52EC094A9FE847DF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class GetEventSegmentRelPartsRequestDTO extends BaseRequestDTO {

    private long elementId;

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }
}
