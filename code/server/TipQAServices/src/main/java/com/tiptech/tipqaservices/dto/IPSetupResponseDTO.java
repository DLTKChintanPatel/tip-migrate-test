// LINT_TAG 4E64B40B226583C7623B3D0F17EDC12A1BC71F3CA26A2616B7DA18E4AEB1D3D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
/**
 *
 * @author Paul
 */
public class IPSetupResponseDTO extends BaseDTO {

    private IpPwadmin ipPwadmin;
    private IpSetup ipSetup;

    public IPSetupResponseDTO () {
    }

    public IpPwadmin getIpPwadmin () {
        return ipPwadmin;
    }

    public void setIpPwadmin ( IpPwadmin ipPwadmin ) {
        this.ipPwadmin = ipPwadmin;
    }

    public IpSetup getIpSetup () {
        return ipSetup;
    }

    public void setIpSetup ( IpSetup ipSetup ) {
        this.ipSetup = ipSetup;
    }
}
