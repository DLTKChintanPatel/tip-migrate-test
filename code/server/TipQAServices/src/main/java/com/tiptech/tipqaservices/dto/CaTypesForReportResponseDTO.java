// LINT_TAG 12E07999761ACA1D63F8141F1A5760C4E3FFF1AF3FB003E586ABCEAAF8147AED
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CaTypesForReportResponseDTO extends BaseDTO{
    private List<String> activeCaTypes;    
    private List<String> allCaTypes;

    public List<String> getActiveCaTypes() {
        return activeCaTypes;
    }

    public void setActiveCaTypes(List<String> activeCaTypes) {
        this.activeCaTypes = activeCaTypes;
    }

    public List<String> getAllCaTypes() {
        return allCaTypes;
    }

    public void setAllCaTypes(List<String> allCaTypes) {
        this.allCaTypes = allCaTypes;
    }

}
