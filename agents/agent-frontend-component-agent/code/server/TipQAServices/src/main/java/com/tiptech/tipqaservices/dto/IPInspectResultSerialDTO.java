// LINT_TAG 5998E508B2F5BFD9B4DB19E2A99081BAE4FB92BF53C209BAFF0ED39F9A38CF5A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author tab
 */
public class IPInspectResultSerialDTO {
    private String serialNumber;
    private Long childNcsn;
    private String childNcsnStatus;
    
    public IPInspectResultSerialDTO() {
    }
    
    public IPInspectResultSerialDTO(String serialNumber,
                                    Long childNcsn,
                                    String childNcsnStatus) {
        this.serialNumber = serialNumber;
        this.childNcsn = childNcsn;
        this.childNcsnStatus = childNcsnStatus;
    }
    
    public String getSerialNumber() {
        return serialNumber;
    }
    
    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }
    
    public Long getChildNcsn() {
        return childNcsn;
    }
    
    public void setChildNcsn(Long childNcsn) {
        this.childNcsn = childNcsn;
    }
    
    public String getChildNcsnStatus() {
        return childNcsnStatus;
    }
    
    public void setChildNcsnStatus(String childNcsnStatus) {
        this.childNcsnStatus = childNcsnStatus;
    }
}
