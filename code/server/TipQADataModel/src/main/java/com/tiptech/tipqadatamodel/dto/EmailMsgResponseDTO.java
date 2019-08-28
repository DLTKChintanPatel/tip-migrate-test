// LINT_TAG EBC8F3124A45A7A0D03B6FE712DB0583CC61806459919FF91B45C6A557043618

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import java.util.List;

public class EmailMsgResponseDTO extends BaseDTO {
    private List<GEmailMsgWeb> gEmailMsg;

    public List<GEmailMsgWeb> getgEmailMsg() {
        return gEmailMsg;
    }

    public void setgEmailMsg(List<GEmailMsgWeb> gEmailMsg) {
        this.gEmailMsg = gEmailMsg;
    }
}
