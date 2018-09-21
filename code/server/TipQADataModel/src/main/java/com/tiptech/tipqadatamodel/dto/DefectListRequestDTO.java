// LINT_TAG 5417501A99C9CA2AB455869A3EF230CF61D17E8E33D5D36EE649C716ED51491C

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class DefectListRequestDTO extends BaseRequestDTO{
    private String defectCode;

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }
    
}
