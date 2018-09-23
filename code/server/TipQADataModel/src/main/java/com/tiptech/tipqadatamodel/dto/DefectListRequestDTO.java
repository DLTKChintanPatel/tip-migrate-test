// LINT_TAG EBBBBE5EC017B7A0E5CCCEB135231CEC2DA58FD8D4269AB99881FDDE4D89E516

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
