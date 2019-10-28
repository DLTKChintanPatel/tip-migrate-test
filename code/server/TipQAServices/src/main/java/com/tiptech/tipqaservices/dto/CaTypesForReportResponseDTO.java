// LINT_TAG 581B3835504F809455F5A1BC7514CE10F0DE32061F0684AB2E6991A9309C320D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CaTypesForReportResponseDTO extends BaseDTO{
    private List<String> activeCaTypes;    
    private List<String> inactiveCaTypes;

    public List<String> getActiveCaTypes() {
        return activeCaTypes;
    }

    public void setActiveCaTypes(List<String> activeCaTypes) {
        this.activeCaTypes = activeCaTypes;
    }

    public List<String> getInactiveCaTypes() {
        return inactiveCaTypes;
    }

    public void setInactiveCaTypes(List<String> inactiveCaTypes) {
        this.inactiveCaTypes = inactiveCaTypes;
    }

}
