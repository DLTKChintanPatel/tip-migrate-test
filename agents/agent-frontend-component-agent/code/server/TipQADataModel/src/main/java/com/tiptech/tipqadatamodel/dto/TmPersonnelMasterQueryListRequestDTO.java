
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class TmPersonnelMasterQueryListRequestDTO extends BaseRequestDTO{
    private String personnelId;

    private String loginId;

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
