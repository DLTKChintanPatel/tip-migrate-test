// LINT_TAG CD6F8B86CE1A68CD1E2FA424D4BC047297379BE732D35BAEEC612AB74E443C6E
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;



@Entity
@Table(name = "G_DASHBOARD_USER_WEB")
public class GDashboardUserWeb extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_DASHBOARD_USER_WEB_PK")
    private long gDBUserWebPk;

    @Column(name = "LOGINID", nullable = false, length = 8)
    private String loginid;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ITEM_ID", nullable = false)
    private long itemId;
    @Column(name = "DISPLAY_ORDER")
    private long displayOrder;
    @Column(name = "EMAIL_ON_ALERT_HIGH", nullable = false, length = 1)
    private String emailOnAlertHigh;
    @Column(name = "EMAIL_ON_ALERT_LOW", nullable = false, length = 1)
    private String emailOnAlertLow;
    @Column(name = "EMAIL_SENT", length = 1)
    private String emailSent;
    @Column(name = "CHART_ORDER")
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