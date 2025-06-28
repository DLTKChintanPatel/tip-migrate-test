/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import java.util.List;

/**
 *
 * @author rs
 */
public class StandardDispositionListResponseDTO extends BaseDTO{
    private List<GStandardDisp> dispositionRecordList;

    public List<GStandardDisp> getDispositionRecordList() {
        return dispositionRecordList;
    }

    public void setDispositionRecordList(List<GStandardDisp> dispositionRecordList) {
        this.dispositionRecordList = dispositionRecordList;
    }
}
