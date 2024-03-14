// LINT_TAG 9AEF317E34C577D42F2AB95CD07444A75DE6AB1E37815795E2DE105D58B6BDF5

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class DefectLocationListRequestDTO extends BaseRequestDTO{
    private String defectLocation;
    private String defectLocDesc;

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getDefectLocDesc() {
        return defectLocDesc;
    }

    public void setDefectLocDesc(String defectLocDesc) {
        this.defectLocDesc = defectLocDesc;
    }
    
}
