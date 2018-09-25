// LINT_TAG 3670965B9E3F0A91149C05AE24120D858176EC2DF40F5A6B81C16C6DB5E1C58F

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
