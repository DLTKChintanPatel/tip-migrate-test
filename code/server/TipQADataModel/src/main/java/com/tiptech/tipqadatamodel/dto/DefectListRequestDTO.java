// LINT_TAG 8F9A5129380436D17B103DD8C266DC6F5D81A45496DA37A50C04BC68B69F70BA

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
