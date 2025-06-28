// LINT_TAG 5AFBD767EE1540A018065B1188B64C28D885E1318E6FAAC4DE4B329D268D5B15

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class DefectLocationDefectRelDeleteRequestDTO extends BaseRequestDTO{
    private long GDefectLocRelPk;
    private String defectLocation;

    public long getGDefectLocRelPk() {
        return GDefectLocRelPk;
    }

    public void setGDefectLocRelPk(long GDefectLocRelPk) {
        this.GDefectLocRelPk = GDefectLocRelPk;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

}
