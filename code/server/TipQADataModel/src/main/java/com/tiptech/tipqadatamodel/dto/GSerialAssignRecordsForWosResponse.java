// LINT_TAG 4A7555C1F6A10FE1CE3DB4FDA14151FC900329BAE9C6AD96280DA81AC0C11762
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
