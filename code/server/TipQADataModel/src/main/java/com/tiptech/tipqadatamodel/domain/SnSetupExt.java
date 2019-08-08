// LINT_TAG 1EE72128ED22172F83753B234D9D7C2EB6583EF8A50D59EBFC0A1AED70A48B14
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
    }

    public long getSnSetupPk() {
        return snSetupPk;
    }

    public void setSnSetupPk(long snSetupPk) {
        this.snSetupPk = snSetupPk;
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

}
