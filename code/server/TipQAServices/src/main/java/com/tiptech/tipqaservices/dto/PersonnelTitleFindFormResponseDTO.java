// LINT_TAG 5F76A36D08F7B2B850B2ED90F8E427B1AE3DD87DFDB79265A1469629330E222C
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
