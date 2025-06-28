// LINT_TAG 4375FC8B7EDA9F1A3FB6E35DAB99CCE86AF1FB15244C94B56A1D07CFA690DE8C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class SerialBaseRequestDTO extends RequestDTO {
    private String workOrder;
    private String partNumber;
    private String partRevision;
    private String businessUnit;
    private String customerNumber;
    private String enterpriseIdentifier;
    private String issuingAgencyCode;
    
    public SerialBaseRequestDTO() {}

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getCustomerNumber () {
        return customerNumber;
    }

    public void setCustomerNumber ( String customerNumber ) {
        this.customerNumber = customerNumber;
    }

    public String getEnterpriseIdentifier () {
        return enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier ( String enterpriseIdentifier ) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }

    public String getIssuingAgencyCode () {
        return issuingAgencyCode;
    }

    public void setIssuingAgencyCode ( String issuingAgencyCode ) {
        this.issuingAgencyCode = issuingAgencyCode;
    }
    
    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = null;
        if ( StringUtils.isEmpty( workOrder ) ) {
            message = addMessage( message, "\nWork Order : " );
            message.append( workOrder );
        }
        if ( StringUtils.isEmpty( partNumber ) ) {
            message = addMessage( message, "\nPart Number : " );
            message.append( partNumber );
        }
        return message;
    }
}
