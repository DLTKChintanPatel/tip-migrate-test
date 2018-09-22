// LINT_TAG 687077B47C6A914C9F338644E077E1C5D8BE647C39867E705616660C1F9B6ADA

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class DefectListResponseDTO extends BaseDTO{
    private List<NcGeneralDefectDataDTO> defectList;

    public List<NcGeneralDefectDataDTO> getDefectList() {
        return defectList;
    }

    public void setDefectList(List<NcGeneralDefectDataDTO> defectList) {
        this.defectList = defectList;
    }
}
