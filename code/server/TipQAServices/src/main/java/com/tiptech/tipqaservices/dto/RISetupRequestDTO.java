// LINT_TAG 66E8B168E209B6AE593BED556D99DE051798478FA3ACD95DFA6E0EA2A832CABF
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
