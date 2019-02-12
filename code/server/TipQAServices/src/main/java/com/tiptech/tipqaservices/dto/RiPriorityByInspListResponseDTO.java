// LINT_TAG FFBA21AB38786F8BEBEC52F38C9008C000A18E036E5D679D40748F2B52913334
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiPriorityByInspDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class RiPriorityByInspListResponseDTO extends BaseDTO {

    private List<RiPriorityByInspDTO> riPriorityByInspList;

    public List<RiPriorityByInspDTO> getRiPriorityByInspList() {
        return riPriorityByInspList;
    }

    public void setRiPriorityByInspList(List<RiPriorityByInspDTO> riPriorityByInspList) {
        this.riPriorityByInspList = riPriorityByInspList;
    }

    @Override
    public String toString() {
        return "RiPriorityByInspListResponseDTO{" + "riPriorityByInspList=" + riPriorityByInspList + '}';
    }
    
}
