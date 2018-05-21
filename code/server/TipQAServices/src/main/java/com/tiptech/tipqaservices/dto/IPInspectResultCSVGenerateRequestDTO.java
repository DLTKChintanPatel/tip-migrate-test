// LINT_TAG A33B8EA6D9100BDD60B5464BC69DD8A9DF951F7643E64FCC6BB81C0EEE6F4ED2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author tab
 */
public class IPInspectResultCSVGenerateRequestDTO {
    private String workOrder;
    private String partNumber;
    private String partDesc;
    private Long lotQty;
    private BigDecimal qtyAccepted;
    private String loginId;
    private String remarks;
    private String etiHours;
    private String modifications;
    private List<IPInspectResultSerialDTO> serialList;
    
    public IPInspectResultCSVGenerateRequestDTO() {
    }
    
    public IPInspectResultCSVGenerateRequestDTO(String workOrder,
                                                String partNumber,
                                                Long lotQty,
                                                BigDecimal qtyAccepted,
                                                String loginId,
                                                String remarks,
                                                String etiHours,
                                                String modifications,
                                                List<IPInspectResultSerialDTO> serialList) {
        this.workOrder = workOrder;
        this.partNumber = partNumber;
        this.lotQty = lotQty;
        this.qtyAccepted = qtyAccepted;
        this.loginId = loginId;
        this.remarks = remarks;
        this.etiHours = etiHours;
        this.modifications = modifications;
        this.serialList = serialList;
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
    
    public Long getLotQty() {
        return lotQty;
    }
    
    public void setLotQty(Long lotQty) {
        this.lotQty = lotQty;
    }
    
    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }
    
    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }
    
    public String getLoginId() {
        return loginId;
    }
    
    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public String getRemarks() {
        return remarks;
    }
    
    public void setRemarks(String remarks) {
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
    
    public List<IPInspectResultSerialDTO> getSerialList() {
        return serialList;
    }
    
    public void setSerialList(List<IPInspectResultSerialDTO> serialList) {
        this.serialList = serialList;
    }
}
