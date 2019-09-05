// LINT_TAG 203DC540E783F60F5C0AA177AD598B4DC8961BCD01AA30FF5D498B8CC6E9BD08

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
