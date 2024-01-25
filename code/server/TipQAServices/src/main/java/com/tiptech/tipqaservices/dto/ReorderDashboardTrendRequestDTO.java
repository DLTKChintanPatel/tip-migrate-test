// LINT_TAG FE531EE593B11D985EF012D4328CB3E4364C78B6B650F49FEB400659EA67DC81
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
