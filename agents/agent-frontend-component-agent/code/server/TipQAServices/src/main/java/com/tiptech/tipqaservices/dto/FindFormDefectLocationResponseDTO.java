/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormDefectLocationResponseDTO extends BaseDTO{
    private List<GDefectLocation> defectLocationList;

    public List<GDefectLocation> getDefectLocationList() {
        return defectLocationList;
    }

    public void setDefectLocationList(List<GDefectLocation> defectLocationList) {
        this.defectLocationList = defectLocationList;
    }
}
