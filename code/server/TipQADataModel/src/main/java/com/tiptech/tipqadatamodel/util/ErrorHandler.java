// LINT_TAG 47F98A3569E6E6B0659E5763331751F75BFA41B5AE06512C64AE323BEF922AFD
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.StgBase;

public class ErrorHandler {

    public static void handleError(EnumTypes.AGENT_STAT stat, String message, StgBase base) {
        if (stat != null) {
            base.setErrorCode(stat.getValue());
        }
        else {
            base.setErrorCode(null);
        }

        base.setErrorMsg(message);
    }

    public static EnumTypes.AGENT_STAT getStat(boolean isSuccess) {
        return isSuccess ? EnumTypes.AGENT_STAT.SUCCESS : EnumTypes.AGENT_STAT.FAILURE;
    }

}
