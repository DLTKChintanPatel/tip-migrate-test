// LINT_TAG D1160CB0A8E354E88E38E7B10616DE50A1623D68E2565C9646BAD4B4DF108E75
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DMViewerBUResponseDTO extends BaseDTO {

    private List<BusinessUnitDTO> businessUnitList;
    private List<DmDocumentResultDTO> resultList;

    public List<BusinessUnitDTO> getBusinessUnitList() {
        return businessUnitList;
    }

    public void setBusinessUnitList(List<BusinessUnitDTO> businessUnitList) {
        this.businessUnitList = businessUnitList;
    }

    public List<DmDocumentResultDTO> getResultList() {
        return resultList;
    }

    public void setResultList(List<DmDocumentResultDTO> resultList) {
        this.resultList = resultList;
    }
}
