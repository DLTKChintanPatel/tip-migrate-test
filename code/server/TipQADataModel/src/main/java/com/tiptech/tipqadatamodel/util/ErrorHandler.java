// LINT_TAG A1D7CBB802CB53BA101890100935C444ACE1C598EEA0030E8207627D4F87236F
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.StgBase;
import java.sql.SQLException;

public class ErrorHandler {

    public static void handleError(EnumTypes.AGENT_STAT stat, String message, StgBase base) throws SQLException {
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
