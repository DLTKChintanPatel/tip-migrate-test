/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class IpPwAdminResponseDTO extends BaseDTO {

    private IpPwadmin ipPwadmin;

    public IpPwAdminResponseDTO () {
    }

    public IpPwadmin getIpPwadmin () {
        return ipPwadmin;
    }

    public void setIpPwadmin ( IpPwadmin ipPwadmin ) {
        this.ipPwadmin = ipPwadmin;
    }

    
    @Override
    public String toString() {
        return "IpPwAdminResponseDTO{" + "ipPwadmin=" + ipPwadmin + '}';
    }

}
