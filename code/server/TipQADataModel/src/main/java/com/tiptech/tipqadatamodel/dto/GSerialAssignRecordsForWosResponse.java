// LINT_TAG F8C30F91C7BB6A14E185E339650661D1B6DAF94B25F03B5CEA5C8831D6202692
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
