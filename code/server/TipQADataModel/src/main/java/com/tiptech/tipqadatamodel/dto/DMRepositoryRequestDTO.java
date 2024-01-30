// LINT_TAG F4D830EC86101451FB687F040D5F405F8843C0F5EF6B4D7821A715AE5AA482A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


/**
 *
 * @author jmc
 */
public class DMRepositoryRequestDTO {
    
    private long dmrsn;
    private String businessUnit;

    public DMRepositoryRequestDTO() {
    }

    public long getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(long dmrsn) {
        this.dmrsn = dmrsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) { //|| isNull(this.getDmrsn()) || this.getDmrsn() == 0) {
            String message = "DM Repository request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
                    //+ ":\nDMRSN : " + getDmrsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
