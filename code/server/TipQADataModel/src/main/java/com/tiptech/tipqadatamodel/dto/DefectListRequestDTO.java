// LINT_TAG 28DB3DD05CB9CC15CD870010DC682ADCC19947C7747F3527052B037649E75EDF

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
