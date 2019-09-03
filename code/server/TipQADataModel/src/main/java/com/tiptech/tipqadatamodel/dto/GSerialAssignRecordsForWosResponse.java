// LINT_TAG C2D2A4C07789EBF42DBC0746ED4BE70AE668ACEC67DF5CBCFD68C1C13469DA7B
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
