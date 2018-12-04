// LINT_TAG 9FF9C0128F3D62A0524B789B71C267AE1CF5D1ABD6A3FBBA9F7BBB02E6F3B41B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RICriteriaAuxResponseDTO extends BaseDTO {

    private List<GDefectCodes> defectCodes;

    public RICriteriaAuxResponseDTO() {
    }

    public List<GDefectCodes> getDefectCodes() {
        return defectCodes;
    }

    public void setDefectCodes(List<GDefectCodes> defectCodes) {
        this.defectCodes = defectCodes;
    }

}
