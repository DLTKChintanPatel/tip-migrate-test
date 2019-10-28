// LINT_TAG 7840323DF56A5163D597E4E67CAF74B11A2A4AA1E3DA9FAD43DC056583BC21B3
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
