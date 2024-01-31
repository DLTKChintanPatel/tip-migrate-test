package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class IpSetupDTO extends BaseDTO {

    private IpSetup ipSetup;

    public IpSetupDTO () {
    }

    public void setIpSetup ( IpSetup ipSetup ) {
        this.ipSetup = ipSetup;
    }

    public IpSetup getIpSetup () {
        return ipSetup;
    }
}
