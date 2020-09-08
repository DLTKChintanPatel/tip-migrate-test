// LINT_TAG 6C990216DB6BDE84F384501B2B65F1609999756F65227F4E136C1678D46E495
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

    public static void setStgTableError(EnumTypes.ERROR_CODE errorCode, StgBase base) throws SQLException {
        base.setrStatus("E");
        base.setErrorCode(errorCode.getErrorCode());
        base.setErrorMsg(errorCode.getErrorMsg());
    }

}
