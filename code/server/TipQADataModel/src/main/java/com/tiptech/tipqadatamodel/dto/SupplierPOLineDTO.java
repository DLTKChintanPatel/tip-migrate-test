package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class SupplierPOLineDTO {
    private String supplier;
    private String supplierName;
    private String poNumber;
    private BigDecimal poLine;
    private BigDecimal lotQty;
    private String project;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateReceived;

    public SupplierPOLineDTO() {}

    public SupplierPOLineDTO(Object[] obj) {
        this.supplier = (String)obj[0];
        this.supplierName = (String)obj[1];
        this.poNumber = (String)obj[2];
        this.poLine = (BigDecimal)obj[3];
        this.lotQty = (BigDecimal)obj[4];
        this.project = (String)obj[5];
        this.dateReceived = (Date)obj[6];
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public BigDecimal getPoLine() {
        return poLine;
    }

    public void setPoLine(BigDecimal poLine) {
        this.poLine = poLine;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public Date getDateReceived() {
        return dateReceived;
    }

    public void setDateReceived(Date dateReceived) {
        this.dateReceived = dateReceived;
    }
}
