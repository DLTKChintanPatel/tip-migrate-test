// LINT_TAG 5F4FB6DD8A1312F0F35211EA6FF4F6C57920B338BAD701BC25A8DE9C23B41962
package com.tiptech.tipqadatamodel.dto;

public class ProgramCodeAccessBusinessUnitDTO {
    private String businessUnit;
    private String programCodeAccess;
    private String programCode;
    private String programDesc;
    public ProgramCodeAccessBusinessUnitDTO() {}

    public ProgramCodeAccessBusinessUnitDTO(Object[] row) {
        this.businessUnit = (String) row[0];
        this.programCodeAccess = (String) row[1];
        this.programCode = (String) row[2];
        this.programDesc = (String) row[3];
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getProgramCodeAccess() {
        return programCodeAccess;
    }

    public void setProgramCodeAccess(String programCodeAccess) {
        this.programCodeAccess = programCodeAccess;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getProgramDesc() {
        return programDesc;
    }

    public void setProgramDesc(String programDesc) {
        this.programDesc = programDesc;
    }
}
