// LINT_TAG 3BA8F82763B4D9B933013C12FA4DB5F2165FB0B700D6A63EF7727262E6A02A3B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.List;
import java.util.Date;


public class NcClosureReportDTO {
    private String letter;
    private BigDecimal phyQuantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRev;
    private long revision;
    private BigDecimal quantity;
    private String closCom;
    private String attachment;
    private String traceableItemsAlloc;
    private String revisedBy;
    private List<DataSegmentForReportDTO> dataSegmentList;

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public BigDecimal getPhyQuantity() {
        return phyQuantity;
    }

    public void setPhyQuantity(BigDecimal phyQuantity) {
        this.phyQuantity = phyQuantity;
    }

    public Date getDateRev() {
        return dateRev;
    }

    public void setDateRev(Date dateRev) {
        this.dateRev = dateRev;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getClosCom() {
        return closCom;
    }

    public void setClosCom(String closCom) {
        this.closCom = closCom;
    }

    public String getAttachment() {
        return attachment;
    }

    public void setAttachment(String attachment) {
        this.attachment = attachment;
    }

    public String getTraceableItemsAlloc() {
        return traceableItemsAlloc;
    }

    public void setTraceableItemsAlloc(String traceableItemsAlloc) {
        this.traceableItemsAlloc = traceableItemsAlloc;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }
}
