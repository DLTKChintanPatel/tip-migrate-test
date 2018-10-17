// LINT_TAG 7609BA14D6129EA86BB5CEE4C2E992997D924FBF8D342C7F3B2325AC0BB60698
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class AllBusinessUnitResponseDTO extends BaseDTO{
    private List<AcIdsBum> businessUnitList;

    public void setBusinessUnitList(List<AcIdsBum> businessUnitList) {
        this.businessUnitList = businessUnitList;
    }

    public List<AcIdsBum> getBusinessUnitList() {
        return businessUnitList;
    }
}
