// LINT_TAG E0385563C2FF584C395D28A603A8F06021A0E6564A1CBC2BCBB226C6A035C6A4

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
