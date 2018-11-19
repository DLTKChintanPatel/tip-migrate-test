// LINT_TAG 7EE719C814711B3239047F308A39DEDA10584CC6F304504F678791DA195B4A53
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.RequestDTO;

/**
 *
 * @author Paul
 */
public class RISetupRequestDTO extends RequestDTO {

    private RiSetup riSetup;

    public RISetupRequestDTO() {
    }

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(riSetup == null) {
            message = addMessage(message, "\nRiSetup : ");
            message.append(riSetup);
        }
        return message;
    }
}
