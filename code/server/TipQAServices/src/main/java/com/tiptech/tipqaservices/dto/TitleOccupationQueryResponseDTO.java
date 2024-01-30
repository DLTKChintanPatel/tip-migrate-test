// LINT_TAG 616330170AC3D3637A96979BCA42539E2C8419DD1A7A3335359AE7F44E4BEFD1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcPersonnelTitle;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TitleOccupationQueryResponseDTO extends BaseDTO {
    private List<AcPersonnelTitle> personnelTitleList;

    public void setPersonnelTitleList(List<AcPersonnelTitle> personnelTitleList) {
        this.personnelTitleList = personnelTitleList;
    }

    public List<AcPersonnelTitle> getPersonnelTitleList() {
        return personnelTitleList;
    }
}
