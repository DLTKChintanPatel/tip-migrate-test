// LINT_TAG 34FC1F39F2258228A4C249235CF6D67199D857A347F9C6F023249AF0805FCCFC
package com.tiptech.tipqadatamodel.domain;

public class SrVendorLetterQm  extends DomainBase {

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
    }

    public String getConfigName() {
        return configName;
    }

    public void setConfigName(String configName) {
        this.configName = configName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
