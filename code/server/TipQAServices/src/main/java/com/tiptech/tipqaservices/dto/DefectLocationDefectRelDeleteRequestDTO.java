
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
