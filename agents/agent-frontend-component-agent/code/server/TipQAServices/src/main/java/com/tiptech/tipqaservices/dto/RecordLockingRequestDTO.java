// LINT_TAG ADB69A82B3C3319C0FFD945EE40A77CA4FA666CC2F64A411C361FA8887BEA031
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RecordLockingRequestDTO extends BaseDTO {

    private long lockSN;
    private String moduleCode;
    private String loginId;
    private String lockValue;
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

    public String getLockValue() {
        return lockValue;
    }

    public void setLockValue(String lockValue) {
        this.lockValue = lockValue;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Record Locking request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nLogin ID : " + getLoginId()
                    + ":\nLock SN : " + getLockSN()
                    + ":\nModule Code : " + getModuleCode();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
