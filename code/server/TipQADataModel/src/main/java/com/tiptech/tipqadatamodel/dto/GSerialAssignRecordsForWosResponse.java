// LINT_TAG 6E366BBA238200BB89AC467F185DFA8EA0E2F929B5D2EC295CA13507C2CBDAAF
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
