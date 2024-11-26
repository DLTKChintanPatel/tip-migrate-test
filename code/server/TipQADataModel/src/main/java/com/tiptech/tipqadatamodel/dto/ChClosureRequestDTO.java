package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChClosure;

public class ChClosureRequestDTO extends BaseRequestDTO {
    private long chsn;
    private String chLetter;

    public long getChsn() { return chsn; }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }
}
