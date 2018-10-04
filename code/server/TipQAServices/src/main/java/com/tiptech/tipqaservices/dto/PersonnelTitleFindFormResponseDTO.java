// LINT_TAG 3D64B1A8439A22F23D983D0DD48A9ECAAC64C6200E538E3818565E7DBA3CAA1D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcPersonnelTitle;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class PersonnelTitleFindFormResponseDTO extends BaseDTO{
    private List<AcPersonnelTitle> personnelTitleList;

    public void setPersonnelTitleList(List<AcPersonnelTitle> personnelTitleList) {
        this.personnelTitleList = personnelTitleList;
    }

    public List<AcPersonnelTitle> getPersonnelTitleList() {
        return personnelTitleList;
    }
}
