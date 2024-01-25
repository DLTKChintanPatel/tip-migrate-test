// LINT_TAG 18EE111458A086250DE673806CB0435100FD7801A3C05FFBE79A2A5B6AF91248
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;

/**
 *
 * @author Paul
 */
public class DmTypeDeleteRequestDTO extends RequestDTO {
    private Long dmTypePk;
    
    public DmTypeDeleteRequestDTO() {}

    public Long getDmTypePk() {
        return dmTypePk;
    }

    public void setDmTypePk(Long dmTypePk) {
        this.dmTypePk = dmTypePk;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(this.getDmTypePk() == null || this.getDmTypePk() == 0) {
            message = addMessage(message, "\nDM Type Pk: ");
            message.append(this.getDmTypePk());
        }
        return message;
    }
}
