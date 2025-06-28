//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CommonCriteriaLookupDTO;
import java.util.List;

public class CommonCriteriaLookupResponseDTO extends BaseDTO{
    
    private List<CommonCriteriaLookupDTO> commonCriteriaList;

    public List<CommonCriteriaLookupDTO> getCommonCriteriaList() {
        return commonCriteriaList;
    }

    public void setCommonCriteriaList(List<CommonCriteriaLookupDTO> commonCriteriaList) {
        this.commonCriteriaList = commonCriteriaList;
    }
}
