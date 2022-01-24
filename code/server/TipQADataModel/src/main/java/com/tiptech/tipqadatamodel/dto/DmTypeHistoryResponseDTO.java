// LINT_TAG 7B518E85709F4571CF90EDBF3101A2203C8ED913C14D44C44093ABC74C9FE3A9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmTypeExtHist;
import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmTypeHistoryResponseDTO extends BaseDTO{

    private List<DmTypeHist> dmTypeHistList;
    private List<DmTypeExtHist> dmTypeExtHistList;

    public List<DmTypeHist> getDmTypeHistList() {
        return dmTypeHistList;
    }

    public void setDmTypeHistList(List<DmTypeHist> dmTypeHistList) {
        this.dmTypeHistList = dmTypeHistList;
    }

    public List<DmTypeExtHist> getDmTypeExtHistList() {
        return dmTypeExtHistList;
    }

    public void setDmTypeExtHistList(List<DmTypeExtHist> dmTypeExtHistList) {
        this.dmTypeExtHistList = dmTypeExtHistList;
    }
}
