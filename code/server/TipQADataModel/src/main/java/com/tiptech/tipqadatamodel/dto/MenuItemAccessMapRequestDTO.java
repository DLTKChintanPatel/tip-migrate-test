// LINT_TAG C90781650AC8F5375635B4038F77758F69F06C430E700A8A2B9B4FA133BF082C
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class MenuItemAccessMapRequestDTO extends BaseRequestDTO {
    private String loginId;
    private List<String> modules;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<String> getModules() {
        return modules;
    }

    public void setModules(List<String> modules) {
        this.modules = modules;
    }

    @Override
    public boolean validate() throws Exception {
        if (this.getBusinessUnit() == null || this.getLoginId() == null) {
            String message = "Query request expects a value for the following : \nReceived the values:" +
                    "\nBusiness Unit: " + this.getBusinessUnit() + "\nLogin Id: " + this.getLoginId();
            throw new IllegalArgumentException(message);
        }
        return true;
    }
}
