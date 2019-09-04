// LINT_TAG 26A1DE7376B589E422BF5C5D6872AA0EF6E266444705257F7B62107201F63009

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
