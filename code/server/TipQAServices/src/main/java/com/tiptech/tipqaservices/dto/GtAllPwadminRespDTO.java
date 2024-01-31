package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GtAllPwadminRespDTO extends BaseDTO {
    private List<GtPwadmin> gtPwadminList;
    private boolean isGtMotdEnabled;

    public List<GtPwadmin> getGtPwadminList() {
        return gtPwadminList;
    }

    public void setGtPwadminList(List<GtPwadmin> gtPwadminList) {
        this.gtPwadminList = gtPwadminList;
    }

    public boolean isGtMotdEnabled() {
        return isGtMotdEnabled;
    }

    public void setGtMotdEnabled(boolean gtMotdEnabled) {
        isGtMotdEnabled = gtMotdEnabled;
    }
}
