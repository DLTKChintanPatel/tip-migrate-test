// LINT_TAG AB7D98BA66262BA421820E9099C8A2B2769F436E35C74B2414762D2E3EC96D8E
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_NC_SERIAL")
public class StgNcSerial extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "DETAIL_SN_ID")
    private long detailSnId;
    @Column(name = "DETAIL_ID", nullable = false)
    private long detailId;
    @Column(name = "SERIAL_NUMBER", length = 40)
    private String serialNumber;
    @Column(name = "HEAT_CODE", length = 20)
    private String heatCode;
    @Column(name = "DATE_CODE", length = 20)
    private String dateCode;
    @Column(name = "LOT_CODE", length = 50)
    private String lotCode;
    @Column(name = "TRACE_CODE", length = 60)
    private String traceCode;
    @Column(name = "MOD_LINK_TRANSACT_SN")
    private Long modLinkTransactSn;
    @Column(name = "QUANTITY", nullable = false)
    private BigDecimal quantity;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
    private Date hostLastImportDate;

    public long getDetailSnId() {
        return detailSnId;
    }

    public void setDetailSnId(long detailSnId) {
        this.detailSnId = detailSnId;
    }

    public long getDetailId() {
        return detailId;
    }

    public void setDetailId(long detailId) {
        this.detailId = detailId;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public Long getModLinkTransactSn() {
        return modLinkTransactSn;
    }

    public void setModLinkTransactSn(Long modLinkTransactSn) {
        this.modLinkTransactSn = modLinkTransactSn;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    @Override
    public String toString() {
        return "StgNcSerial{" +
                "detailSnId=" + detailSnId +
                ", detailId=" + detailId +
                ", serialNumber='" + serialNumber + '\'' +
                ", heatCode='" + heatCode + '\'' +
                ", dateCode='" + dateCode + '\'' +
                ", lotCode='" + lotCode + '\'' +
                ", traceCode='" + traceCode + '\'' +
                ", modLinkTransactSn=" + modLinkTransactSn +
                ", quantity=" + quantity +
                '}';
    }
}