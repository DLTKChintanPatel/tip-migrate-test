//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.dto.NonconformanceDTO;
import java.util.List;

public class NonconformanceListResponseDTO {
    
    private List<NonconformanceDTO> nonconformanceList;

    public List<NonconformanceDTO> getNonconformanceList() {
        return nonconformanceList;
    }

    public void setNonconformanceList(List<NonconformanceDTO> nonconformanceList) {
        this.nonconformanceList = nonconformanceList;
    }
}
