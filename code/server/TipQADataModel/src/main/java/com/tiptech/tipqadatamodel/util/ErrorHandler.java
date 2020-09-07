// LINT_TAG 82F9C0CE6CBB5C071BAF77F97D8914BA700D6A7AE27C8480258732407116DAEC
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
