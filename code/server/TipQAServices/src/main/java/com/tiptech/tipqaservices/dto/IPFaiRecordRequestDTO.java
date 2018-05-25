package com.tiptech.tipqaservices.dto;

import org.apache.commons.lang3.StringUtils;

public class IPFaiRecordRequestDTO {

    private String partNumber;
    private String partRevision;
    private String operationCode;
    private String businessUnit;
    private String typeCode;

    public IPFaiRecordRequestDTO () {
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

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getTypeCode () {
        return typeCode;
    }

    public void setTypeCode ( String typeCode ) {
        this.typeCode = typeCode;
    }

    public boolean validate () throws Exception {
        
        StringBuilder sb = new StringBuilder();
        if ( StringUtils.isEmpty( this.partNumber ) ) {
            sb.append( "Required: \n" );
            sb.append( "Part Number" );
        }
        if ( StringUtils.isEmpty( this.typeCode ) ) {
            if ( sb.length() == 0 ) {
                sb.append( "Required: \n" );
            } else {
                sb.append( ", " );
            }
            sb.append( "Type Code" );
        }
        if ( sb.length() > 0 ) {
            throw new IllegalArgumentException( sb.toString() );
        }
        
        return true;
    }

}
