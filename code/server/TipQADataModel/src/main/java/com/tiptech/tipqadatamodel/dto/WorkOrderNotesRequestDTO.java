// LINT_TAG 770D1687E94C1FC545435F1171D85CCA57BBF97A9AEE9A2F277E3DAAE57ACB1E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class WorkOrderNotesRequestDTO extends BaseRequestDTO{
   
    private String workOrder;
    private String text;
    private Long attachmentGrp;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
    
    public Long getAttachmentGrp() {
        return attachmentGrp;
    }
    
    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
}
