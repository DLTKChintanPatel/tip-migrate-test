// LINT_TAG C8903FD44115F673DAAB57B7C76D16D11D1AD92112EF7BDEF42DBA8368BA3551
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
