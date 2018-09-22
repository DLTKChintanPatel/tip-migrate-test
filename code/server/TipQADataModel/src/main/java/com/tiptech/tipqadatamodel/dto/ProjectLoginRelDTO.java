// LINT_TAG 8A8BE7716ED767B52D803AB699001B3EAFA2ABB9F605678691AA1BDEFE30E469

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class ProjectLoginRelDTO {
    private long ncProLogPk;
    private String ncProject;
    private String loginid;
    private String firstname;
    private String lastname;
    private String businessUnit;
    private String origBusinessUnit;

    public long getNcProLogPk() {
        return ncProLogPk;
    }

    public void setNcProLogPk(long ncProLogPk) {
        this.ncProLogPk = ncProLogPk;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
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
