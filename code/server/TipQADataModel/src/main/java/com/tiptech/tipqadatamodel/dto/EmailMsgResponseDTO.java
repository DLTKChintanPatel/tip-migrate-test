// LINT_TAG C44AE7361495B142A8530627169898385B7995F93F1C75811121E4E9DDCE1C22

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
