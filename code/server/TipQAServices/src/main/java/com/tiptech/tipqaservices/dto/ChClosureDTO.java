package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChClosure;

public class ChClosureDTO extends ChBaseDTO {
    private ChClosure chClosure;

    public ChClosure getChClosure() {
        return chClosure;
    }

    public void setChClosure(ChClosure chClosure) {
        this.chClosure = chClosure;
    }
}
