/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class IpSetupListResponseDTO extends BaseDTO{
    private List<IpSetup> ipSetupList;

    public List<IpSetup> getIpSetupList() {
        return ipSetupList;
    }

    public void setIpSetupList(List<IpSetup> ipSetupList) {
        this.ipSetupList = ipSetupList;
    }

}
