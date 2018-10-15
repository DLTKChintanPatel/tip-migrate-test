// LINT_TAG CD14E516DC2D0923E5DFFDEE274B6DF76FACC412516C7EB6228D95CA50BEEF86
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
public class TcGetLowerAuditRequestDTO extends RequestDTO {
    
    private String businessUnit;
    private Long ulsn;
    private String partNumber;
    
    public TcGetLowerAuditRequestDTO() {}

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public Long getUlsn () {
        return ulsn;
    }

    public void setUlsn ( Long ulsn ) {
        this.ulsn = ulsn;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }
    
    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = null;
        if ( StringUtils.isEmpty( businessUnit ) ) {
            message = addMessage( message, "\nBusiness Unit : " );
            message.append( businessUnit );
        }
        if ( ulsn == null || ulsn < 1 ) {
            message = addMessage( message, "\nULSN : " );
            message.append( ulsn );
        }
        if ( StringUtils.isEmpty( partNumber ) ) {
            message = addMessage( message, "\nPart Number : " );
            message.append( partNumber );
        }
        return message;
    }
}
