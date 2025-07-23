// LINT_TAG 9B13DDD70F48C5D8D74DAE5EFE7DDD8428EB370972B5AB4552FCC8DFA195E784
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessItemDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtProcessResponseListDTO extends BaseDTO {

    private List<GtProcessItemDTO> records;
    private Integer totalCount;

    public GtProcessResponseListDTO() {
    }

    public List<GtProcessItemDTO> getRecords() {
        return records;
    }

    public void setRecords(List<GtProcessItemDTO> records) {
        this.records = records;
    }

    public Integer getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Integer totalCount) {
        this.totalCount = totalCount;
    }

}
