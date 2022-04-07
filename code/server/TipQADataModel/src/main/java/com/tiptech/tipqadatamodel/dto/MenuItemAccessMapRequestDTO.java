// LINT_TAG D5048816DB92C2D7601E2A25579D09DF66D71675579272B0E5AACB1CC5B7CF65
package com.tiptech.tipqadatamodel.dto;

public class MenuItemAccessMapRequestDTO extends BaseRequestDTO {
    private String loginId;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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
