// LINT_TAG 501434FD7AB5A81F0D1B64ADFE6705296407199EAC188EF5E7DF91CB351A4B5F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import java.util.List;

/**
 *
 * @author rs
 */
public class GSerialAssignRecordsForWosResponse extends BaseDTO {
    private List<GSerialAssign> serialList;

    public List<GSerialAssign> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<GSerialAssign> serialList) {
        this.serialList = serialList;
    }
}
