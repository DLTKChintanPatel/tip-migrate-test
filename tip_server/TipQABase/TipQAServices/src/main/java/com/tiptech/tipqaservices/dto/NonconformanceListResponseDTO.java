//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NonconformanceListDTO;
import java.util.List;

public class NonconformanceListResponseDTO extends BaseDTO{
    
    private List<NonconformanceListDTO> nonconformanceList;
    private Boolean userHasSkill;

    public List<NonconformanceListDTO> getNonconformanceList() {
        return nonconformanceList;
    }

    public void setNonconformanceList(List<NonconformanceListDTO> nonconformanceList) {
        this.nonconformanceList = nonconformanceList;
    }

    public Boolean getUserHasSkill() {
        return userHasSkill;
    }

    public void setUserHasSkill(Boolean userHasSkill) {
        this.userHasSkill = userHasSkill;
    }
}
