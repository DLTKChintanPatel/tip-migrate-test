/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import java.util.List;

/**
 *
 * @author Paul
 */
public class InspectListResponseDTO extends BaseDTO {

    private List<IPInspectRecord> records;

    public InspectListResponseDTO () {
    }

    public List<IPInspectRecord> getRecords () {
        return records;
    }

    public void setRecords ( List<IPInspectRecord> records ) {
        this.records = records;
    }

}
