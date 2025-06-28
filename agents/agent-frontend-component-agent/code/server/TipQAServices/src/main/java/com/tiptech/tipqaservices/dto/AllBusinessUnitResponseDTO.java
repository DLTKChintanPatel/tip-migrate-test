// LINT_TAG 45F97A9899D9B095C2FD3619770EC9C46DDBC6561AAB83ED3F79146E12BBA6FF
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
