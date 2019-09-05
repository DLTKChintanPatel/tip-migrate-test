// LINT_TAG FBEA380CDD22AB119BCE15C63B6D5FF8524AD1AD5316F15F4CF5D81752A43AC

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
