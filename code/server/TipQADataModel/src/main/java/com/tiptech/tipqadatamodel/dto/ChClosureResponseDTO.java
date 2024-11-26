package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChClosure;

public class ChClosureResponseDTO extends BaseDTO {
    private ChClosure chClosure;

    public ChClosureResponseDTO() {
    }

    public ChClosure getChClosure() {
        return chClosure;
    }

    public void setChClosure(ChClosure chClosure) {
        this.chClosure = chClosure;
    }
}
