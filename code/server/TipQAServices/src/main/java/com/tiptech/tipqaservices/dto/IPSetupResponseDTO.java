// LINT_TAG D66B8BA88A4CC36BA256C97AE6785A1AF71682587811A7A7B54C0D26A232EA1C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.ipDuplicateDTO;
import java.util.ArrayList;
import java.util.List;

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
