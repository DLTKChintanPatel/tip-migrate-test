// LINT_TAG 2CDD7FA8610B989F0F81801A0720765AAE201C0DC1DB753F444B3045124C085D

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class DefectLocationListRequestDTO extends BaseRequestDTO{
    private String defectLocation;

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }
 
}
