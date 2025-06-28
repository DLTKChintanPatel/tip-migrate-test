// LINT_TAG 4549B459AA7F8B78FA9722A3C65E17E8189654F9B2729BFCB481BB99EF53E219
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;

import java.util.List;

public class SaveClockOffRequestDTO extends BaseRequestDTO{
    List<SfeClock> sfeClockList;
    private String loginAuthenticated;

    public List<SfeClock> getSfeClockList() {
        return sfeClockList;
    }

    public void setSfeClockList(List<SfeClock> sfeClockList) {
        this.sfeClockList = sfeClockList;
    }

    public String getLoginAuthenticated() {
        return loginAuthenticated;
    }

    public void setLoginAuthenticated(String loginAuthenticated) {
        this.loginAuthenticated = loginAuthenticated;
    }
}
