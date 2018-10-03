// LINT_TAG BCF222CEEA8A1075F260A3808D05C99B0374414B0D62297EDE8740DA25E1B32B

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class DefectListRequestDTO extends BaseRequestDTO{
    private String defectCode;
    private String defLongDesc;

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefLongDesc() {
        return defLongDesc;
    }

    public void setDefLongDesc(String defLongDesc) {
        this.defLongDesc = defLongDesc;
    }
    
}
