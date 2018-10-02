// LINT_TAG 258D6FB380A4FDADEB429A7CD79B713EEB70F75670236AD70201291D410412B2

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
