// LINT_TAG 7C566427EFFFB28CFA7245AB79937B2DE98627D130A0258DB8000045DF22C7AC
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Basic;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.sql.SQLException;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Paul
 */
@Entity
@Table(name = "SN_SETUP_EXT")
public class SnSetupExt {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SN_SETUP_PK")
    private long snSetupPk;
    private String alwDvaprSerialAccept;   //allowDeviceApprSerialNumRtvDispoAndSubseqAccept;
    @Column(name = "EVL_NONROUT_SPC_FAIL_AS_EXCEPT", nullable = false, length = 1)
    private String evlNonroutSpcFailAsExcept;
    private String pvtDvaprSerialNoAcptRidis; //prvntDeviceApprSerialNumWithoutAcceptRiDispo;
    private String pvtDvaprSerialNoAcptIpdis; //prvntDeviceApprSerialNumWithoutAcceptIpDispo;
    private String showAllNonUniqTraceByRi; //showAllNonUniqueRiTraceByException;
    private String showAllNonUniqTraceByIp; //showAllNonUniqueIpTraceByException;
    private String showSerialSntestInspFail; //showAllSerializedSnTestInspectionFailuresAsException;
    @Column(name = "INVENTORY_ITEM_NUMBER_VALIDATE", nullable = false, length = 1)
    private String inventoryItemNumberValidate;
    @Column(name = "SHELF_LIFE_EXPIRE_VALIDATE", nullable = false, length = 1)
    private String shelfLifeExpireValidate;
    @Column(name = "SHELF_LIFE_WIP_EXPIRE_VALIDATE", nullable = false, length = 1)
    private String shelfLifeWipExpireValidate;
    @Column(name = "ENABLE_LOWER_TRACE_CONF_EMAIL", nullable = false, length = 1)
    private String enableLowerTraceConfEmail;
    @Column(name = "NOTIFY_TEMPLATE", length = 100)
    private String notifyTemplate;
    @Column(name = "INCLUDE_TRAVELER_IN_GENEALOGY", nullable = false, length = 1)
    private String includeWoTravelerInGenealogy;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "TRACE_REPORT_CONFIG")
    private Clob traceReportConfig;
    @Column(name = "INTERVAL_WARNING_TEMPLATE", length = 100)
    private String intervalWarningTemplate;
    @Column(name = "EVAL_WO_COMP_FAIL_AS_EXCEPT", nullable = false, length = 1)
    private String evalWoCompFailAsExcept;

    // non db fields
    @Transient
    private String traceReportConfigString;
    // one-to-one
    @JsonIgnore
    @Transient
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
        this.evalWoCompFailAsExcept = "F";
    }

    public Clob getTraceReportConfig() {
        return traceReportConfig;
    }

    public void setTraceReportConfig(Clob traceReportConfig) throws SQLException {
        this.traceReportConfig = traceReportConfig;
        this.traceReportConfigString = clobToString(traceReportConfig);
    }

    public String getTraceReportConfigString() {
        return traceReportConfigString;
    }

    public void setTraceReportConfigString(String traceReportConfigString) throws SQLException {
        this.traceReportConfig = stringToClob(traceReportConfigString);
        this.traceReportConfigString = traceReportConfigString;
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

    public Clob stringToClob(String str) throws SQLException {
        Clob clobObject = null;
        if (str != null) {
            clobObject = new javax.sql.rowset.serial.SerialClob(str.toCharArray());
        }
        return clobObject;
    }

    public String clobToString(Clob clobObject) throws SQLException {
        String str = "";
        if (clobObject != null && clobObject.length() > 0) {
            str = clobObject.getSubString(1, (int) clobObject.length());
        }
        return str;
    }

    public String getIntervalWarningTemplate() {
        return intervalWarningTemplate;
    }

    public void setIntervalWarningTemplate(String intervalWarningTemplate) {
        this.intervalWarningTemplate = intervalWarningTemplate;
    }

    public String getEvalWoCompFailAsExcept() {
        return evalWoCompFailAsExcept;
    }

    public void setEvalWoCompFailAsExcept(String evalWoCompFailAsExcept) {
        this.evalWoCompFailAsExcept = evalWoCompFailAsExcept;
    }
}