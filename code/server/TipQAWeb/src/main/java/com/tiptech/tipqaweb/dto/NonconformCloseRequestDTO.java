//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

public class NonconformCloseRequestDTO {
    private String ncNumber;
    private String businessUnit;
    private String loginId;
    private Long ncsn;

    public String getNCNumber() {
        return ncNumber;
    }

    public void setNCNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }
}
