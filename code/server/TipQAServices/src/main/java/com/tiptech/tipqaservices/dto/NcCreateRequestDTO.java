
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class NcCreateRequestDTO {   
    private String businessUnit;
    private long ncsn;
    private String serialNumber;
    private String ncLetter;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    @Override
    public String toString() {
        return "NcCreateRequestDTO{" + "businessUnit=" + businessUnit + ", ncsn=" + ncsn + ", serialNumber=" + serialNumber + ", ncLetter=" + ncLetter + '}';
    }
    
    
}
