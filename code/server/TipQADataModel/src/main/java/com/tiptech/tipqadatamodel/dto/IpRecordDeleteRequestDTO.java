/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author cbp
 */
public class IpRecordDeleteRequestDTO extends BaseRequestDTO{
    private long ipsn;
    private boolean deleteSpcSession;

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public boolean isDeleteSpcSession() {
        return deleteSpcSession;
    }

    public void setDeleteSpcSession(boolean deleteSpcSession) {
        this.deleteSpcSession = deleteSpcSession;
    }
}
