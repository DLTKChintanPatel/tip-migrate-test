// LINT_TAG 7DF26799238B082A0CAFA0C750E4B1B0E407AE2830065C2C008D42E020950E88

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class ProgramLoginRelDTO extends BaseRequestDTO{
    
    private long ncProgramToLoginPk;
    private String programCode;
    private String loginid;
    private String firstname;
    private String lastname;
    private String businessUnit;
    private String origBusinessUnit;

    public long getNcProgramToLoginPk() {
        return ncProgramToLoginPk;
    }

    public void setNcProgramToLoginPk(long ncProgramToLoginPk) {
        this.ncProgramToLoginPk = ncProgramToLoginPk;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
    
}
