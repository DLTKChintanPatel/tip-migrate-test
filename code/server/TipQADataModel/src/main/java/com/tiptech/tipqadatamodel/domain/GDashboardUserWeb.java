// LINT_TAG CD6F8B86CE1A68CD1E2FA424D4BC047297379BE732D35BAEEC612AB74E443C6E
package com.tiptech.tipqadatamodel.domain;



public class GDashboardUserWeb extends DomainBase {

    private long gDBUserWebPk;

    private String loginid;
    private String businessUnit;
    private long itemId;
    private long displayOrder;
    private String emailOnAlertHigh;
    private String emailOnAlertLow;
    private String emailSent;
    private Long chartOrder;

    public GDashboardUserWeb() {
        super();
    }

    public long getgDBUserWebPk() {
        return gDBUserWebPk;
    }

    public void setgDBUserWebPk(long gDBUserWebPk) {
        this.gDBUserWebPk = gDBUserWebPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getItemId() {
        return itemId;
    }

    public void setItemId(long itemId) {
        this.itemId = itemId;
    }

    public long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(long displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getEmailOnAlertHigh() {
        return emailOnAlertHigh;
    }

    public void setEmailOnAlertHigh(String emailOnAlertHigh) {
        this.emailOnAlertHigh = emailOnAlertHigh;
    }

    public String getEmailOnAlertLow() {
        return emailOnAlertLow;
    }

    public void setEmailOnAlertLow(String emailOnAlertLow) {
        this.emailOnAlertLow = emailOnAlertLow;
    }

    public String getEmailSent() {
        return emailSent;
    }

    public void setEmailSent(String emailSent) {
        this.emailSent = emailSent;
    }

    public Long getChartOrder() {
        return chartOrder;
    }

    public void setChartOrder(Long chartOrder) {
        this.chartOrder = chartOrder;
    }
}
