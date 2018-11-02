// LINT_TAG DC5B513D9D578ECFDD3E7D7D588FD815910A0FBA97C29EA3F95E7480E8DA7E8F
package com.tiptech.tipqadatamodel.domain;


import java.util.Date;

public class UserChart extends DomainBase {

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
