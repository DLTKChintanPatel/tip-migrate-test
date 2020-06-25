// LINT_TAG 9FDA21595DABA4BD7D7855270E96B11C4084580367E142B1E2945EFAF7391CDB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

public class ReorderDashboardTrendRequestDTO extends RequestDTO {
    private String loginId;
    private int toIndex;
    private int fromIndex;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public int getToIndex() {
        return toIndex;
    }

    public void setToIndex(int toIndex) {
        this.toIndex = toIndex;
    }

    public int getFromIndex() {
        return fromIndex;
    }

    public void setFromIndex(int fromIndex) {
        this.fromIndex = fromIndex;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringHelper.isNullorEmpty(this.loginId)) {
            message = addMessage(message, "\n Invalid request.\n");
        }
        return message;
    }
}
