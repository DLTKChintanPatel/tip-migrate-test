// LINT_TAG C8E9D8E42CEC2593AFBC0684EE115DA95944D9EEB2DA70C831EB5A847C6C56C0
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
