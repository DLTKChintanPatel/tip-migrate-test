// LINT_TAG 9B41394B8D2237436FBF5F77135646FB506C5D0EB8991984297C7F3B0DE016B2
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author Paul
 */
public class SnSetupExt {

    private long snSetupPk;
    private String alwDvaprSerialAccept;   //allowDeviceApprSerialNumRtvDispoAndSubseqAccept;
    private String evlNonroutSpcFailAsExcept;
    private String pvtDvaprSerialNoAcptRidis; //prvntDeviceApprSerialNumWithoutAcceptRiDispo;
    private String pvtDvaprSerialNoAcptIpdis; //prvntDeviceApprSerialNumWithoutAcceptIpDispo;
    private String showAllNonUniqTraceByRi; //showAllNonUniqueRiTraceByException;
    private String showAllNonUniqTraceByIp; //showAllNonUniqueIpTraceByException;
    private String showSerialSntestInspFail; //showAllSerializedSnTestInspectionFailuresAsException;
    private String inventoryItemNumberValidate;
    private String shelfLifeExpireValidate;
    private String shelfLifeWipExpireValidate;
    private String enableLowerTraceConfEmail;
    private String notifyTemplate;
    private String includeWoTravelerInGenealogy;
    // one-to-one
    @JsonIgnore
    private SnSetup snSetup;

    public SnSetupExt() {
        this.alwDvaprSerialAccept = "F";
        this.evlNonroutSpcFailAsExcept = "F";
        this.pvtDvaprSerialNoAcptRidis = "F";
        this.pvtDvaprSerialNoAcptIpdis = "F";
        this.showAllNonUniqTraceByRi = "F";
        this.showAllNonUniqTraceByIp = "F";
        this.showSerialSntestInspFail = "F";
        this.inventoryItemNumberValidate = "0";
        this.shelfLifeExpireValidate = "O";
        this.shelfLifeWipExpireValidate = "O";
        this.enableLowerTraceConfEmail = "F";
        this.notifyTemplate = "";
        this.includeWoTravelerInGenealogy = "F";
    }

    public long getSnSetupPk() {
        return snSetupPk;
    }

    public void setSnSetupPk(long snSetupPk) {
        this.snSetupPk = snSetupPk;
    }

    public void setEnableLowerTraceConfEmail(String enableLowerTraceConfEmail) {
        this.enableLowerTraceConfEmail = enableLowerTraceConfEmail;
    }

    public String getEnableLowerTraceConfEmail() {
        return enableLowerTraceConfEmail;
    }

    public void setInventoryItemNumberValidate(String inventoryItemNumberValidate) {
        this.inventoryItemNumberValidate = inventoryItemNumberValidate;
    }

    public String getInventoryItemNumberValidate() {
        return inventoryItemNumberValidate;
    }

    public String getAlwDvaprSerialAccept() {
        return alwDvaprSerialAccept;
    }

    public void setAlwDvaprSerialAccept(String alwDvaprSerialAccept) {
        this.alwDvaprSerialAccept = alwDvaprSerialAccept;
    }

    public String getEvlNonroutSpcFailAsExcept() {
        return evlNonroutSpcFailAsExcept;
    }

    public void setEvlNonroutSpcFailAsExcept(String evlNonroutSpcFailAsExcept) {
        this.evlNonroutSpcFailAsExcept = evlNonroutSpcFailAsExcept;
    }

    public String getPvtDvaprSerialNoAcptRidis() {
        return pvtDvaprSerialNoAcptRidis;
    }

    public void setPvtDvaprSerialNoAcptRidis(String pvtDvaprSerialNoAcptRidis) {
        this.pvtDvaprSerialNoAcptRidis = pvtDvaprSerialNoAcptRidis;
    }

    public String getPvtDvaprSerialNoAcptIpdis() {
        return pvtDvaprSerialNoAcptIpdis;
    }

    public void setPvtDvaprSerialNoAcptIpdis(String pvtDvaprSerialNoAcptIpdis) {
        this.pvtDvaprSerialNoAcptIpdis = pvtDvaprSerialNoAcptIpdis;
    }

    public String getShowAllNonUniqTraceByRi() {
        return showAllNonUniqTraceByRi;
    }

    public void setShowAllNonUniqTraceByRi(String showAllNonUniqTraceByRi) {
        this.showAllNonUniqTraceByRi = showAllNonUniqTraceByRi;
    }

    public String getShowAllNonUniqTraceByIp() {
        return showAllNonUniqTraceByIp;
    }

    public void setShowAllNonUniqTraceByIp(String showAllNonUniqTraceByIp) {
        this.showAllNonUniqTraceByIp = showAllNonUniqTraceByIp;
    }

    public String getShowSerialSntestInspFail() {
        return showSerialSntestInspFail;
    }

    public void setShowSerialSntestInspFail(String showSerialSntestInspFail) {
        this.showSerialSntestInspFail = showSerialSntestInspFail;
    }

    public SnSetup getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetup snSetup) {
        this.snSetup = snSetup;
    }

    public String getShelfLifeExpireValidate() {
        return shelfLifeExpireValidate;
    }

    public void setShelfLifeExpireValidate(String shelfLifeExpireValidate) {
        this.shelfLifeExpireValidate = shelfLifeExpireValidate;
    }

    public String getShelfLifeWipExpireValidate() {
        return shelfLifeWipExpireValidate;
    }

    public void setShelfLifeWipExpireValidate(String shelfLifeWipExpireValidate) {
        this.shelfLifeWipExpireValidate = shelfLifeWipExpireValidate;
    }

    public String getNotifyTemplate() {
        return notifyTemplate;
    }

    public void setNotifyTemplate(String notifyTemplate) {
        this.notifyTemplate = notifyTemplate;
    }

    public String getIncludeWoTravelerInGenealogy() {
        return includeWoTravelerInGenealogy;
    }

    public void setIncludeWoTravelerInGenealogy(String includeWoTravelerInGenealogy) {
        this.includeWoTravelerInGenealogy = includeWoTravelerInGenealogy;
    }
}
