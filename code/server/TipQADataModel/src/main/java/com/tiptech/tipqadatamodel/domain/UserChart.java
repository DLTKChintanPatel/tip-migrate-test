package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Date;

public class UserChart implements Serializable {

    private Long userCharPK;
    private String loginId;
    private Long chartId;
    private Date dateCreated;

    public Long getUserCharPK() {
        return userCharPK;
    }

    public void setUserCharPK(Long userCharPK) {
        this.userCharPK = userCharPK;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getChartId() {
        return chartId;
    }

    public void setChartId(Long chartId) {
        this.chartId = chartId;
    }

    public Date getDateCreated() {
        return dateCreated;
    }

    public void setDateCreated(Date dateCreated) {
        this.dateCreated = dateCreated;
    }

}
