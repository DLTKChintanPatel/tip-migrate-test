// LINT_TAG 650B7CDA820E1D9AA53378230E2B62BDDF801C92CE4F8BC68528B1028D261438

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;


public class IPLotResultSubReportDTO {
    private BigDecimal lotQty;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyScrap;
    private BigDecimal qtyMrb;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateInsp;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    private String inspBy;
    private String country;
    private String additionalChanges;
    private List<LinkedNcDTO> ncList;

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public BigDecimal getQtyScrap() {
        return qtyScrap;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public String getInspBy() {
        return inspBy;
    }

    public String getCountry() {
        return country;
    }

    public String getAdditionalChanges() {
        return additionalChanges;
    }

    public List<LinkedNcDTO> getNcList() {
        return ncList;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public void setQtyScrap(BigDecimal qtyScrap) {
        this.qtyScrap = qtyScrap;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public void setAdditionalChanges(String additionalChanges) {
        this.additionalChanges = additionalChanges;
    }

    public void setNcList(List<LinkedNcDTO> ncList) {
        this.ncList = ncList;
    }
    
}
