/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.dto;

/**
 *
 * @author avmin
 */
public class DeleteInspectionRowRequestDTO extends UserLoginResponseDTO {

    private long numResultSn;
    private Long ipsn;
    private String critCode;
    private Long critRev;
    private Long critSn;

    public long getNumResultSn() {
        return numResultSn;
    }

    public void setNumResultSn(long numResultSn) {
        this.numResultSn = numResultSn;
    }

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

}
