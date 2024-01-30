//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class StandardRemarkRequestDTO extends BaseDTO {

    private String businessUnit;
    private String masterBusinessUnit;
    private String module;
    private String shortDesc;

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit () {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit ( String masterBusinessUnit ) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getModule () {
        return module;
    }

    public void setModule ( String module ) {
        this.module = module;
    }

    public String getShortDesc () {
        return shortDesc;
    }

    public void setShortDesc ( String shortDesc ) {
        this.shortDesc = shortDesc;
    }

    @Override
    public String toString () {
        StringBuilder strBu = new StringBuilder( 100 )
                .append( "Class : " ).append( getClass().getCanonicalName() )
                .append( "\n businessUnit : " ).append( this.businessUnit )
                .append( "\n masterBusinessUnit : " ).append( this.masterBusinessUnit )
                .append( "\n module: ").append( this.module )
                .append( "\n shortDesc: ").append( this.shortDesc );

        return strBu.toString();
    }

    @Override
    public boolean validate () throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if ( this.getBusinessUnit() == null ) {
            String message = "Standard Remark request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException( message );
        }
        result = true;

        return result;
    }
}
