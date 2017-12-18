/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author pkk
 */
public class AMAuditTypeCommCritDeleteRequestDTO {
    private long amAuditToCritPk;
    
    public AMAuditTypeCommCritDeleteRequestDTO() {}
    
    public AMAuditTypeCommCritDeleteRequestDTO(long amAuditToCritPk) {
        this.amAuditToCritPk = amAuditToCritPk;
    }

    public long getAmAuditToCritPk() {
        return amAuditToCritPk;
    }

    public void setAmAuditToCritPk(long amAuditToCritPk) {
        this.amAuditToCritPk = amAuditToCritPk;
    }

}
