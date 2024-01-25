/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardClosure;
import java.util.List;

/**
 *
 * @author rs
 */
public class StandardClosureListResponseDTO extends BaseDTO{
    private List<GStandardClosure> closureRecordList;

    public List<GStandardClosure> getClosureRecordList() {
        return closureRecordList;
    }

    public void setClosureRecordList(List<GStandardClosure> closureRecordList) {
        this.closureRecordList = closureRecordList;
    }
}
