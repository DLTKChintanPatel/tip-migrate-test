// LINT_TAG C42350A73BE21F1607990BFB076755C36D277EED4619B995C4282B7C5437ED42
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SPC_WECO_RESULT")
public class SpcWecoResult extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SPC_WECO_RESULT_PK")
    private long spcWecoResultPk;
    @Column(name = "SESSION_SN", nullable = false)
    private long sessionSn;
    @Column(name = "CRIT_SN", nullable = false)
    private long critSn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "XBAR_1_OUTSIDE_ZONE_A", length = 1)
    private String xbar1OutsideZoneA;
    @Column(name = "XBAR_2_OF_3_SUCC_IN_ZONE_A", length = 1)
    private String xbar2Of3SuccInZoneA;
    @Column(name = "XBAR_4_OF_5_SUCC_IN_ZONE_B", length = 1)
    private String xbar4Of5SuccInZoneB;
    @Column(name = "XBAR_8_SUCC_IN_ZONE_C", length = 1)
    private String xbar8SuccInZoneC;
    @Column(name = "XBAR_9_SUCC_IN_ZONE_C", length = 1)
    private String xbar9SuccInZoneC;
    @Column(name = "XBAR_6_CONS_TREND", length = 1)
    private String xbar6ConsTrend;
    @Column(name = "XBAR_14_CONS_ALT", length = 1)
    private String xbar14ConsAlt;
    @Column(name = "XBAR_8_CONS_NOT_IN_ZONE_C", length = 1)
    private String xbar8ConsNotInZoneC;
    @Column(name = "XBAR_15_CONS_IN_ZONE_C", length = 1)
    private String xbar15ConsInZoneC;
    @Column(name = "RANGE_1_OUTSIDE_ZONE_A", length = 1)
    private String range1OutsideZoneA;
    @Column(name = "RANGE_2_OF_3_SUCC_IN_ZONE_A", length = 1)
    private String range2Of3SuccInZoneA;
    @Column(name = "RANGE_4_OF_5_SUCC_IN_ZONE_B", length = 1)
    private String range4Of5SuccInZoneB;
    @Column(name = "RANGE_8_SUCC_IN_ZONE_C", length = 1)
    private String range8SuccInZoneC;
    @Column(name = "RANGE_9_SUCC_IN_ZONE_C", length = 1)
    private String range9SuccInZoneC;
    @Column(name = "RANGE_6_CONS_TREND", length = 1)
    private String range6ConsTrend;
    @Column(name = "RANGE_14_CONS_ALT", length = 1)
    private String range14ConsAlt;
    @Column(name = "RANGE_8_CONS_NOT_IN_ZONE_C", length = 1)
    private String range8ConsNotInZoneC;
    @Column(name = "RANGE_15_CONS_IN_ZONE_C", length = 1)
    private String range15ConsInZoneC;
    @Column(name = "RESULT_ID")
    private Long resultId;
    
    public SpcWecoResult() {
    }

    public SpcWecoResult(long spcWecoResultPk, long sessionSn, long critSn, String businessUnit, String xbar1OutsideZoneA, String xbar2Of3SuccInZoneA, String xbar4Of5SuccInZoneB, String xbar8SuccInZoneC, String xbar9SuccInZoneC, String xbar6ConsTrend, String xbar14ConsAlt, String xbar8ConsNotInZoneC, String xbar15ConsInZoneC, String range1OutsideZoneA, String range2Of3SuccInZoneA, String range4Of5SuccInZoneB, String range8SuccInZoneC, String range9SuccInZoneC, String range6ConsTrend, String range14ConsAlt, String range8ConsNotInZoneC, String range15ConsInZoneC, Long resultId) {
        this.spcWecoResultPk = spcWecoResultPk;
        this.sessionSn = sessionSn;
        this.critSn = critSn;
        this.businessUnit = businessUnit;
        this.xbar1OutsideZoneA = xbar1OutsideZoneA;
        this.xbar2Of3SuccInZoneA = xbar2Of3SuccInZoneA;
        this.xbar4Of5SuccInZoneB = xbar4Of5SuccInZoneB;
        this.xbar8SuccInZoneC = xbar8SuccInZoneC;
        this.xbar9SuccInZoneC = xbar9SuccInZoneC;
        this.xbar6ConsTrend = xbar6ConsTrend;
        this.xbar14ConsAlt = xbar14ConsAlt;
        this.xbar8ConsNotInZoneC = xbar8ConsNotInZoneC;
        this.xbar15ConsInZoneC = xbar15ConsInZoneC;
        this.range1OutsideZoneA = range1OutsideZoneA;
        this.range2Of3SuccInZoneA = range2Of3SuccInZoneA;
        this.range4Of5SuccInZoneB = range4Of5SuccInZoneB;
        this.range8SuccInZoneC = range8SuccInZoneC;
        this.range9SuccInZoneC = range9SuccInZoneC;
        this.range6ConsTrend = range6ConsTrend;
        this.range14ConsAlt = range14ConsAlt;
        this.range8ConsNotInZoneC = range8ConsNotInZoneC;
        this.range15ConsInZoneC = range15ConsInZoneC;
        this.resultId = resultId;
    }

    public String getXbar9SuccInZoneC() {
        return xbar9SuccInZoneC;
    }

    public void setXbar9SuccInZoneC(String xbar9SuccInZoneC) {
        this.xbar9SuccInZoneC = xbar9SuccInZoneC;
    }

    public String getRange9SuccInZoneC() {
        return range9SuccInZoneC;
    }

    public void setRange9SuccInZoneC(String range9SuccInZoneC) {
        this.range9SuccInZoneC = range9SuccInZoneC;
    }

    public long getSpcWecoResultPk() {
        return spcWecoResultPk;
    }

    public void setSpcWecoResultPk(long spcWecoResultPk) {
        this.spcWecoResultPk = spcWecoResultPk;
    }

    public long getSessionSn() {
        return sessionSn;
    }

    public void setSessionSn(long sessionSn) {
        this.sessionSn = sessionSn;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getXbar1OutsideZoneA() {
        return xbar1OutsideZoneA;
    }

    public void setXbar1OutsideZoneA(String xbar1OutsideZoneA) {
        this.xbar1OutsideZoneA = xbar1OutsideZoneA;
    }

    public String getXbar2Of3SuccInZoneA() {
        return xbar2Of3SuccInZoneA;
    }

    public void setXbar2Of3SuccInZoneA(String xbar2Of3SuccInZoneA) {
        this.xbar2Of3SuccInZoneA = xbar2Of3SuccInZoneA;
    }

    public String getXbar4Of5SuccInZoneB() {
        return xbar4Of5SuccInZoneB;
    }

    public void setXbar4Of5SuccInZoneB(String xbar4Of5SuccInZoneB) {
        this.xbar4Of5SuccInZoneB = xbar4Of5SuccInZoneB;
    }

    public String getXbar8SuccInZoneC() {
        return xbar8SuccInZoneC;
    }

    public void setXbar8SuccInZoneC(String xbar8SuccInZoneC) {
        this.xbar8SuccInZoneC = xbar8SuccInZoneC;
    }

    public String getXbar6ConsTrend() {
        return xbar6ConsTrend;
    }

    public void setXbar6ConsTrend(String xbar6ConsTrend) {
        this.xbar6ConsTrend = xbar6ConsTrend;
    }

    public String getXbar14ConsAlt() {
        return xbar14ConsAlt;
    }

    public void setXbar14ConsAlt(String xbar14ConsAlt) {
        this.xbar14ConsAlt = xbar14ConsAlt;
    }

    public String getXbar8ConsNotInZoneC() {
        return xbar8ConsNotInZoneC;
    }

    public void setXbar8ConsNotInZoneC(String xbar8ConsNotInZoneC) {
        this.xbar8ConsNotInZoneC = xbar8ConsNotInZoneC;
    }

    public String getXbar15ConsInZoneC() {
        return xbar15ConsInZoneC;
    }

    public void setXbar15ConsInZoneC(String xbar15ConsInZoneC) {
        this.xbar15ConsInZoneC = xbar15ConsInZoneC;
    }

    public String getRange1OutsideZoneA() {
        return range1OutsideZoneA;
    }

    public void setRange1OutsideZoneA(String range1OutsideZoneA) {
        this.range1OutsideZoneA = range1OutsideZoneA;
    }

    public String getRange2Of3SuccInZoneA() {
        return range2Of3SuccInZoneA;
    }

    public void setRange2Of3SuccInZoneA(String range2Of3SuccInZoneA) {
        this.range2Of3SuccInZoneA = range2Of3SuccInZoneA;
    }

    public String getRange4Of5SuccInZoneB() {
        return range4Of5SuccInZoneB;
    }

    public void setRange4Of5SuccInZoneB(String range4Of5SuccInZoneB) {
        this.range4Of5SuccInZoneB = range4Of5SuccInZoneB;
    }

    public String getRange8SuccInZoneC() {
        return range8SuccInZoneC;
    }

    public void setRange8SuccInZoneC(String range8SuccInZoneC) {
        this.range8SuccInZoneC = range8SuccInZoneC;
    }

    public String getRange6ConsTrend() {
        return range6ConsTrend;
    }

    public void setRange6ConsTrend(String range6ConsTrend) {
        this.range6ConsTrend = range6ConsTrend;
    }

    public String getRange14ConsAlt() {
        return range14ConsAlt;
    }

    public void setRange14ConsAlt(String range14ConsAlt) {
        this.range14ConsAlt = range14ConsAlt;
    }

    public String getRange8ConsNotInZoneC() {
        return range8ConsNotInZoneC;
    }

    public void setRange8ConsNotInZoneC(String range8ConsNotInZoneC) {
        this.range8ConsNotInZoneC = range8ConsNotInZoneC;
    }

    public String getRange15ConsInZoneC() {
        return range15ConsInZoneC;
    }

    public void setRange15ConsInZoneC(String range15ConsInZoneC) {
        this.range15ConsInZoneC = range15ConsInZoneC;
    }

    public Long getResultId() {
        return resultId;
    }

    public void setResultId(Long resultId) {
        this.resultId = resultId;
    }
}