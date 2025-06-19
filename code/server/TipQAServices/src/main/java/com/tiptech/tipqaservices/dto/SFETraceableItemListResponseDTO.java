/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFETraceableItemDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SFETraceableItemListResponseDTO extends BaseDTO {

    private List<SFETraceableItemDTO> list;
    private long totalCount;

    public SFETraceableItemListResponseDTO () {
    }

    public List<SFETraceableItemDTO> getList () {
        return list;
    }

    public void setList ( List<SFETraceableItemDTO> list ) {
        this.list = list;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }
}
