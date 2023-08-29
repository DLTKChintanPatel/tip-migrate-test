// LINT_TAG 97C4E3CFC7F395A24C71F0EAA027DF58E4C5E9B67CAC5328B1FD5A509EF5632D
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.math.BigDecimal;
import java.sql.Clob;
import java.util.Date;

public class LabelIpInsp extends DomainBase {
    private long labelIpInspId;
    private String businessUnit;
    private String workOrder;
    private String partNumber;
    private String partDesc;
    private BigDecimal lotQty;
    private BigDecimal qtyAccepted;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "REMARKS", columnDefinition = "CLOB", nullable = true)
    private Clob remarks;
    private String etiHours;
    private String modifications;
    private Long ncNumber1;
    private String ncStatus1;
    private Long ncNumber2;
    private String ncStatus2;
    private Long ncNumber3;
    private String ncStatus3;
    private Long ncNumber4;
    private String ncStatus4;
    private Long ncNumber5;
    private String ncStatus5;
    private Long ncNumber6;
    private String ncStatus6;
    private Long ncNumber7;
    private String ncStatus7;
    private Long ncNumber8;
    private String ncStatus8;
    private Long ncNumber9;
    private String ncStatus9;
    private Long ncNumber10;
    private String ncStatus10;
    private Long ncNumber11;
    private String ncStatus11;
    private Long ncNumber12;
    private String ncStatus12;
    private Long ncNumber13;
    private String ncStatus13;
    private Long ncNumber14;
    private String ncStatus14;
    private Long ncNumber15;
    private String ncStatus15;
    private Long ncNumber16;
    private String ncStatus16;
    private Long ncNumber17;
    private String ncStatus17;
    private Long ncNumber18;
    private String ncStatus18;
    private Long ncNumber19;
    private String ncStatus19;
    private Long ncNumber20;
    private String ncStatus20;
    private Long ncNumber21;
    private String ncStatus21;
    private Long ncNumber22;
    private String ncStatus22;
    private Long ncNumber23;
    private String ncStatus23;
    private Long ncNumber24;
    private String ncStatus24;
    private Long ncNumber25;
    private String ncStatus25;
    private Long ncNumber26;
    private String ncStatus26;
    private Long ncNumber27;
    private String ncStatus27;
    private Long ncNumber28;
    private String ncStatus28;
    private Long ncNumber29;
    private String ncStatus29;
    private Long ncNumber30;
    private String ncStatus30;
    private Date dateGenerated;

    public long getLabelIpInspId() {
        return labelIpInspId;
    }

    public void setLabelIpInspId(long labelIpInspId) {
        this.labelIpInspId = labelIpInspId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public Clob getRemarks() {
        return remarks;
    }

    public void setRemarks(Clob remarks) {
        this.remarks = remarks;
    }

    public String getEtiHours() {
        return etiHours;
    }

    public void setEtiHours(String etiHours) {
        this.etiHours = etiHours;
    }

    public String getModifications() {
        return modifications;
    }

    public void setModifications(String modifications) {
        this.modifications = modifications;
    }

    public Long getNcNumber1() {
        return ncNumber1;
    }

    public void setNcNumber1(Long ncNumber1) {
        this.ncNumber1 = ncNumber1;
    }

    public String getNcStatus1() {
        return ncStatus1;
    }

    public void setNcStatus1(String ncStatus1) {
        this.ncStatus1 = ncStatus1;
    }

    public Long getNcNumber2() {
        return ncNumber2;
    }

    public void setNcNumber2(Long ncNumber2) {
        this.ncNumber2 = ncNumber2;
    }

    public String getNcStatus2() {
        return ncStatus2;
    }

    public void setNcStatus2(String ncStatus2) {
        this.ncStatus2 = ncStatus2;
    }

    public Long getNcNumber3() {
        return ncNumber3;
    }

    public void setNcNumber3(Long ncNumber3) {
        this.ncNumber3 = ncNumber3;
    }

    public String getNcStatus3() {
        return ncStatus3;
    }

    public void setNcStatus3(String ncStatus3) {
        this.ncStatus3 = ncStatus3;
    }

    public Long getNcNumber4() {
        return ncNumber4;
    }

    public void setNcNumber4(Long ncNumber4) {
        this.ncNumber4 = ncNumber4;
    }

    public String getNcStatus4() {
        return ncStatus4;
    }

    public void setNcStatus4(String ncStatus4) {
        this.ncStatus4 = ncStatus4;
    }

    public Long getNcNumber5() {
        return ncNumber5;
    }

    public void setNcNumber5(Long ncNumber5) {
        this.ncNumber5 = ncNumber5;
    }

    public String getNcStatus5() {
        return ncStatus5;
    }

    public void setNcStatus5(String ncStatus5) {
        this.ncStatus5 = ncStatus5;
    }

    public Long getNcNumber6() {
        return ncNumber6;
    }

    public void setNcNumber6(Long ncNumber6) {
        this.ncNumber6 = ncNumber6;
    }

    public String getNcStatus6() {
        return ncStatus6;
    }

    public void setNcStatus6(String ncStatus6) {
        this.ncStatus6 = ncStatus6;
    }

    public Long getNcNumber7() {
        return ncNumber7;
    }

    public void setNcNumber7(Long ncNumber7) {
        this.ncNumber7 = ncNumber7;
    }

    public String getNcStatus7() {
        return ncStatus7;
    }

    public void setNcStatus7(String ncStatus7) {
        this.ncStatus7 = ncStatus7;
    }

    public Long getNcNumber8() {
        return ncNumber8;
    }

    public void setNcNumber8(Long ncNumber8) {
        this.ncNumber8 = ncNumber8;
    }

    public String getNcStatus8() {
        return ncStatus8;
    }

    public void setNcStatus8(String ncStatus8) {
        this.ncStatus8 = ncStatus8;
    }

    public Long getNcNumber9() {
        return ncNumber9;
    }

    public void setNcNumber9(Long ncNumber9) {
        this.ncNumber9 = ncNumber9;
    }

    public String getNcStatus9() {
        return ncStatus9;
    }

    public void setNcStatus9(String ncStatus9) {
        this.ncStatus9 = ncStatus9;
    }

    public Long getNcNumber10() {
        return ncNumber10;
    }

    public void setNcNumber10(Long ncNumber10) {
        this.ncNumber10 = ncNumber10;
    }

    public String getNcStatus10() {
        return ncStatus10;
    }

    public void setNcStatus10(String ncStatus10) {
        this.ncStatus10 = ncStatus10;
    }

    public Long getNcNumber11() {
        return ncNumber11;
    }

    public void setNcNumber11(Long ncNumber11) {
        this.ncNumber11 = ncNumber11;
    }

    public String getNcStatus11() {
        return ncStatus11;
    }

    public void setNcStatus11(String ncStatus11) {
        this.ncStatus11 = ncStatus11;
    }

    public Long getNcNumber12() {
        return ncNumber12;
    }

    public void setNcNumber12(Long ncNumber12) {
        this.ncNumber12 = ncNumber12;
    }

    public String getNcStatus12() {
        return ncStatus12;
    }

    public void setNcStatus12(String ncStatus12) {
        this.ncStatus12 = ncStatus12;
    }

    public Long getNcNumber13() {
        return ncNumber13;
    }

    public void setNcNumber13(Long ncNumber13) {
        this.ncNumber13 = ncNumber13;
    }

    public String getNcStatus13() {
        return ncStatus13;
    }

    public void setNcStatus13(String ncStatus13) {
        this.ncStatus13 = ncStatus13;
    }

    public Long getNcNumber14() {
        return ncNumber14;
    }

    public void setNcNumber14(Long ncNumber14) {
        this.ncNumber14 = ncNumber14;
    }

    public String getNcStatus14() {
        return ncStatus14;
    }

    public void setNcStatus14(String ncStatus14) {
        this.ncStatus14 = ncStatus14;
    }

    public Long getNcNumber15() {
        return ncNumber15;
    }

    public void setNcNumber15(Long ncNumber15) {
        this.ncNumber15 = ncNumber15;
    }

    public String getNcStatus15() {
        return ncStatus15;
    }

    public void setNcStatus15(String ncStatus15) {
        this.ncStatus15 = ncStatus15;
    }

    public Long getNcNumber16() {
        return ncNumber16;
    }

    public void setNcNumber16(Long ncNumber16) {
        this.ncNumber16 = ncNumber16;
    }

    public String getNcStatus16() {
        return ncStatus16;
    }

    public void setNcStatus16(String ncStatus16) {
        this.ncStatus16 = ncStatus16;
    }

    public Long getNcNumber17() {
        return ncNumber17;
    }

    public void setNcNumber17(Long ncNumber17) {
        this.ncNumber17 = ncNumber17;
    }

    public String getNcStatus17() {
        return ncStatus17;
    }

    public void setNcStatus17(String ncStatus17) {
        this.ncStatus17 = ncStatus17;
    }

    public Long getNcNumber18() {
        return ncNumber18;
    }

    public void setNcNumber18(Long ncNumber18) {
        this.ncNumber18 = ncNumber18;
    }

    public String getNcStatus18() {
        return ncStatus18;
    }

    public void setNcStatus18(String ncStatus18) {
        this.ncStatus18 = ncStatus18;
    }

    public Long getNcNumber19() {
        return ncNumber19;
    }

    public void setNcNumber19(Long ncNumber19) {
        this.ncNumber19 = ncNumber19;
    }

    public String getNcStatus19() {
        return ncStatus19;
    }

    public void setNcStatus19(String ncStatus19) {
        this.ncStatus19 = ncStatus19;
    }

    public Long getNcNumber20() {
        return ncNumber20;
    }

    public void setNcNumber20(Long ncNumber20) {
        this.ncNumber20 = ncNumber20;
    }

    public String getNcStatus20() {
        return ncStatus20;
    }

    public void setNcStatus20(String ncStatus20) {
        this.ncStatus20 = ncStatus20;
    }

    public Long getNcNumber21() {
        return ncNumber21;
    }

    public void setNcNumber21(Long ncNumber21) {
        this.ncNumber21 = ncNumber21;
    }

    public String getNcStatus21() {
        return ncStatus21;
    }

    public void setNcStatus21(String ncStatus21) {
        this.ncStatus21 = ncStatus21;
    }

    public Long getNcNumber22() {
        return ncNumber22;
    }

    public void setNcNumber22(Long ncNumber22) {
        this.ncNumber22 = ncNumber22;
    }

    public String getNcStatus22() {
        return ncStatus22;
    }

    public void setNcStatus22(String ncStatus22) {
        this.ncStatus22 = ncStatus22;
    }

    public Long getNcNumber23() {
        return ncNumber23;
    }

    public void setNcNumber23(Long ncNumber23) {
        this.ncNumber23 = ncNumber23;
    }

    public String getNcStatus23() {
        return ncStatus23;
    }

    public void setNcStatus23(String ncStatus23) {
        this.ncStatus23 = ncStatus23;
    }

    public Long getNcNumber24() {
        return ncNumber24;
    }

    public void setNcNumber24(Long ncNumber24) {
        this.ncNumber24 = ncNumber24;
    }

    public String getNcStatus24() {
        return ncStatus24;
    }

    public void setNcStatus24(String ncStatus24) {
        this.ncStatus24 = ncStatus24;
    }

    public Long getNcNumber25() {
        return ncNumber25;
    }

    public void setNcNumber25(Long ncNumber25) {
        this.ncNumber25 = ncNumber25;
    }

    public String getNcStatus25() {
        return ncStatus25;
    }

    public void setNcStatus25(String ncStatus25) {
        this.ncStatus25 = ncStatus25;
    }

    public Long getNcNumber26() {
        return ncNumber26;
    }

    public void setNcNumber26(Long ncNumber26) {
        this.ncNumber26 = ncNumber26;
    }

    public String getNcStatus26() {
        return ncStatus26;
    }

    public void setNcStatus26(String ncStatus26) {
        this.ncStatus26 = ncStatus26;
    }

    public Long getNcNumber27() {
        return ncNumber27;
    }

    public void setNcNumber27(Long ncNumber27) {
        this.ncNumber27 = ncNumber27;
    }

    public String getNcStatus27() {
        return ncStatus27;
    }

    public void setNcStatus27(String ncStatus27) {
        this.ncStatus27 = ncStatus27;
    }

    public Long getNcNumber28() {
        return ncNumber28;
    }

    public void setNcNumber28(Long ncNumber28) {
        this.ncNumber28 = ncNumber28;
    }

    public String getNcStatus28() {
        return ncStatus28;
    }

    public void setNcStatus28(String ncStatus28) {
        this.ncStatus28 = ncStatus28;
    }

    public Long getNcNumber29() {
        return ncNumber29;
    }

    public void setNcNumber29(Long ncNumber29) {
        this.ncNumber29 = ncNumber29;
    }

    public String getNcStatus29() {
        return ncStatus29;
    }

    public void setNcStatus29(String ncStatus29) {
        this.ncStatus29 = ncStatus29;
    }

    public Long getNcNumber30() {
        return ncNumber30;
    }

    public void setNcNumber30(Long ncNumber30) {
        this.ncNumber30 = ncNumber30;
    }

    public String getNcStatus30() {
        return ncStatus30;
    }

    public void setNcStatus30(String ncStatus30) {
        this.ncStatus30 = ncStatus30;
    }

    public Date getDateGenerated() {
        return dateGenerated;
    }

    public void setDateGenerated(Date dateGenerated) {
        this.dateGenerated = dateGenerated;
    }
}
