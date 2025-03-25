/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveMultipleIpSpecCritRequestDTO extends BaseDTO{
    private List<IpCriteria> ipCritList;
    private String businessUnit;

    private List<String> userAcceptedWarnings;


    public List<IpCriteria> getIpCritList() {
        return ipCritList;
    }

    public void setIpCritList(List<IpCriteria> ipCritList) {
        this.ipCritList = ipCritList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }


}
