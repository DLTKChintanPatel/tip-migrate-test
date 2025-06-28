// LINT_TAG A832AF27B20719A8386DC2665FFAB40694B94831D49E8A1F17057EBA4EA92786
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.dto.ChListDTO;
import java.util.List;


public class ChListResponseDTO extends ChBaseDTO {
    
    private List<ChListDTO> chList;
    private ChPwadmin chPwadmin;
    private long totalCount;

    public List<ChListDTO> getChList() {
        return chList;
    }

    public void setChList(List<ChListDTO> chList) {
        this.chList = chList;
    }

    public ChPwadmin getChPwadmin() {
        return chPwadmin;
    }

    public void setChPwadmin(ChPwadmin chPwadmin) {
        this.chPwadmin = chPwadmin;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }
}
