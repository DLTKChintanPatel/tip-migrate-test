//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RecordLockingRequestDTO extends BaseDTO{
    
    private long lockSN;
    private String moduleCode;
    private String loginId;
    private String businessUnit;

    public long getLockSN() {
        return lockSN;
    }

    public void setLockSN(long lockSN) {
        this.lockSN = lockSN;
    }

    public String getModuleCode() {
        return moduleCode;
    }

    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
