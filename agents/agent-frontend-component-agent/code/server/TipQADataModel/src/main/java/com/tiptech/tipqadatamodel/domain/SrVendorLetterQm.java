// LINT_TAG 401CCB3199731E5BB0AA0284179B259F5C8CD47789B31912936276AA581247AD
package com.tiptech.tipqadatamodel.domain;

public class SrVendorLetterQm  extends DomainBase {
    private SrVendorLetterQmId srVendorLetterQmId;
    private String configName;
    private String businessUnit;
    private long srVendorLetterPk;
    private String showPoDelivery;
    private String showPoDeliveryOntime;
    private String showPoDeliveryEarly;
    private String showPoDeliveryLate;
    private String showPoDeliveryOutstanding;
    private long periodsPoDelivery;
     
    public SrVendorLetterQm() {
        this.srVendorLetterQmId = new SrVendorLetterQmId();
    }

    public SrVendorLetterQm(String configName, String businessUnit, long srVendorLetterPk, String showPoDelivery, String showPoDeliveryOntime, String showPoDeliveryEarly, String showPoDeliveryLate, String showPoDeliveryOutstanding, long periodsPoDelivery) {
        this.configName = configName;
        this.businessUnit = businessUnit;
        this.srVendorLetterPk = srVendorLetterPk;
        this.showPoDelivery = showPoDelivery;
        this.showPoDeliveryOntime = showPoDeliveryOntime;
        this.showPoDeliveryEarly = showPoDeliveryEarly;
        this.showPoDeliveryLate = showPoDeliveryLate;
        this.showPoDeliveryOutstanding = showPoDeliveryOutstanding;
        this.periodsPoDelivery = periodsPoDelivery;
        this.srVendorLetterQmId = new SrVendorLetterQmId();
        this.srVendorLetterQmId.setConfigName(this.configName);
        this.srVendorLetterQmId.setBusinessUnit(this.businessUnit);
    }

    public SrVendorLetterQmId getSrVendorLetterQmId() {
        return srVendorLetterQmId;
    }

    public void setSrVendorLetterQmId(SrVendorLetterQmId srVendorLetterQmId) {
        this.srVendorLetterQmId = srVendorLetterQmId;
        this.businessUnit = srVendorLetterQmId.getBusinessUnit();
        this.configName = srVendorLetterQmId.getConfigName();
    }

    public String getConfigName() {
        return configName;
    }

    public void setConfigName(String configName) {
        this.configName = configName;
        this.srVendorLetterQmId.setConfigName(configName);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.srVendorLetterQmId.setBusinessUnit(businessUnit);
    }

    public long getSrVendorLetterPk() {
        return srVendorLetterPk;
    }

    public void setSrVendorLetterPk(long srVendorLetterPk) {
        this.srVendorLetterPk = srVendorLetterPk;
    }

    public String getShowPoDelivery() {
        return showPoDelivery;
    }

    public void setShowPoDelivery(String showPoDelivery) {
        this.showPoDelivery = showPoDelivery;
    }

    public String getShowPoDeliveryOntime() {
        return showPoDeliveryOntime;
    }

    public void setShowPoDeliveryOntime(String showPoDeliveryOntime) {
        this.showPoDeliveryOntime = showPoDeliveryOntime;
    }

    public String getShowPoDeliveryEarly() {
        return showPoDeliveryEarly;
    }

    public void setShowPoDeliveryEarly(String showPoDeliveryEarly) {
        this.showPoDeliveryEarly = showPoDeliveryEarly;
    }

    public String getShowPoDeliveryLate() {
        return showPoDeliveryLate;
    }

    public void setShowPoDeliveryLate(String showPoDeliveryLate) {
        this.showPoDeliveryLate = showPoDeliveryLate;
    }

    public String getShowPoDeliveryOutstanding() {
        return showPoDeliveryOutstanding;
    }

    public void setShowPoDeliveryOutstanding(String showPoDeliveryOutstanding) {
        this.showPoDeliveryOutstanding = showPoDeliveryOutstanding;
    }

    public long getPeriodsPoDelivery() {
        return periodsPoDelivery;
    }

    public void setPeriodsPoDelivery(long periodsPoDelivery) {
        this.periodsPoDelivery = periodsPoDelivery;
    }

}
