/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.PsPwadmin;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Anand
 */
public class SiPwAdminResponseDTO extends BaseDTO{
    private PsPwadmin psPwAdmin;
    private RiPwadmin riPwAdmin;

    public PsPwadmin getPsPwAdmin() {
        return psPwAdmin;
    }

    public void setPsPwAdmin(PsPwadmin psPwAdmin) {
        this.psPwAdmin = psPwAdmin;
    }

    public RiPwadmin getRiPwAdmin() {
        return riPwAdmin;
    }

    public void setRiPwAdmin(RiPwadmin riPwAdmin) {
        this.riPwAdmin = riPwAdmin;
    }

    @Override
    public String toString() {
        return "SiPwAdminResponseDTO{" + "psPwAdmin=" + psPwAdmin + ", riPwAdmin=" + riPwAdmin + '}';
    }
    
}
