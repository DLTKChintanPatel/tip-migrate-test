// LINT_TAG C368177F44A2E54A5A2F2C423CC7DE261A34BB393ED5A7A92312C9B7DC622890
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import java.util.List;

public class RiTransactHistListResponseDTO extends BaseDTO {

    private List<RiTransactHist> histList;

    public RiTransactHistListResponseDTO() {
    }

    public List<RiTransactHist> getHistList() {
        return histList;
    }

    public void setHistList(List<RiTransactHist> histList) {
        this.histList = histList;
    }

}
