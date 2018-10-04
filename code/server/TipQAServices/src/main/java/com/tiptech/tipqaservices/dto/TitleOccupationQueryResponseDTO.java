// LINT_TAG 91DE3DEDA977B683CCF6D7E057E496F787F0423C5C1EDD0988FD0E213E6F18CB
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
