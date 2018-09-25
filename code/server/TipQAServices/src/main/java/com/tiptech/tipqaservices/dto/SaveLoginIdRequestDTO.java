// LINT_TAG 3C95FC8682FBE20CB670EDFB84E582D40F689BC565CA28594D26EEAF2C8E55A2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import java.util.List;


public class SaveLoginIdRequestDTO {
    private String loginid;
    private AcIdsDTO acIds;
    private List<GCountryCode> addedCountryCodeList;
    private List<GCountryCode> deletedCountryCodeList;

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setAcIds(AcIdsDTO acIds) {
        this.acIds = acIds;
    }

    public void setAddedCountryCodeList(List<GCountryCode> addedCountryCodeList) {
        this.addedCountryCodeList = addedCountryCodeList;
    }

    public void setDeletedCountryCodeList(List<GCountryCode> deletedCountryCodeList) {
        this.deletedCountryCodeList = deletedCountryCodeList;
    }

    public String getLoginid() {
        return loginid;
    }

    public AcIdsDTO getAcIds() {
        return acIds;
    }

    public List<GCountryCode> getAddedCountryCodeList() {
        return addedCountryCodeList;
    }

    public List<GCountryCode> getDeletedCountryCodeList() {
        return deletedCountryCodeList;
    }
}
