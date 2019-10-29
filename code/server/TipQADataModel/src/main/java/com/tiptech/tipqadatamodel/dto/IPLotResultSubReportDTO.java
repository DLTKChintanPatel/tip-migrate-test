// LINT_TAG 7EE184F69F31DCCCD330AB441519FFEB7AD69AB22C1D03500901B85EB0344FA3

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;


public class IPLotResultSubReportDTO {
    private BigDecimal lotQty;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyScrap;
    private BigDecimal qtyMrb;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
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
