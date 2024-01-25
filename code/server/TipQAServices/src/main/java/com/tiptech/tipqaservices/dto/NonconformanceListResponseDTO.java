//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NonconformanceListDTO;
import java.util.List;

public class NonconformanceListResponseDTO extends BaseDTO{
    
    private List<NonconformanceListDTO> nonconformanceList;

    public List<NonconformanceListDTO> getNonconformanceList() {
        return nonconformanceList;
    }

    public void setNonconformanceList(List<NonconformanceListDTO> nonconformanceList) {
        this.nonconformanceList = nonconformanceList;
    }
}
