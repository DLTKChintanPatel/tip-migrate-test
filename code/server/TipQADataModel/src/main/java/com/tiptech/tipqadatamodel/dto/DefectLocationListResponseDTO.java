/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import java.util.List;

/**
 *
 * @author rs
 */
public class DefectLocationListResponseDTO extends BaseDTO{
    private List<GDefectLocation> defectRecordList ;

    public List<GDefectLocation> getDefectRecordList() {
        return defectRecordList;
    }

    public void setDefectRecordList(List<GDefectLocation> defectRecordList) {
        this.defectRecordList = defectRecordList;
    }
}
