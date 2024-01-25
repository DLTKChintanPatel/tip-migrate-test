// LINT_TAG EE1FEEF751DA38DD40F1EC6F47735FDF0B946B16347499B946D4028225ED1499
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import org.apache.commons.lang3.StringUtils;

import java.util.Date;

public class IpLabelRequestDTO extends RequestDTO {

    private String workOrder;
    private String businessUnit;
    private String partNumber;
    private String partRevision;
    private Long qtyAccept;
    private Long qtyLot;
    private String project;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date inspectDate;
    private String inspectBy;

    public IpLabelRequestDTO() {
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public Long getQtyAccept() {
        return qtyAccept;
    }

    public void setQtyAccept(Long qtyAccept) {
        this.qtyAccept = qtyAccept;
    }

    public Long getQtyLot() {
        return qtyLot;
    }

    public void setQtyLot(Long qtyLot) {
        this.qtyLot = qtyLot;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public Date getInspectDate() {
        return inspectDate;
    }

    public void setInspectDate(Date inspectDate) {
        this.inspectDate = inspectDate;
    }

    public String getInspectBy() {
        return inspectBy;
    }

    public void setInspectBy(String inspectBy) {
        this.inspectBy = inspectBy;
    }

    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = null;
        if ( StringUtils.isEmpty( businessUnit ) ) {
            message = addMessage( message, "\nBusiness Unit : " );
            message.append( businessUnit );
        }
        if ( StringUtils.isEmpty( workOrder ) ) {
            message = addMessage( message, "\nWork Order : " );
            message.append( workOrder );
        }
        if ( StringUtils.isEmpty( partNumber ) ) {
            message = addMessage( message, "\nPart Number : " );
            message.append( partNumber );
        }
        if ( qtyAccept == null ) {
            message = addMessage( message, "\nQty Accepted : " );
            message.append( qtyAccept );
        }
        if ( qtyLot == null ) {
            message = addMessage( message, "\nLot Qty : " );
            message.append( qtyLot );
        }
        if ( inspectDate == null ) {
            message = addMessage( message, "\nInspected Date : " );
            message.append( inspectDate );
        }
        if ( StringUtils.isEmpty( inspectBy ) ) {
            message = addMessage( message, "\nInspected By : " );
            message.append( inspectBy );
        }
        return message;
    }
}
