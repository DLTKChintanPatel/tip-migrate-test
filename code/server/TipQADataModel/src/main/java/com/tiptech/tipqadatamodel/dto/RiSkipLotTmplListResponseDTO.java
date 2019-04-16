// LINT_TAG 92F716097C91712C5BE226DD18AF095C18E29BA90E1714A87CC9E4C344763354
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiSkipLotTmpl;
import java.util.List;

/**
 *
 * @author rs
 */
public class RiSkipLotTmplListResponseDTO extends BaseDTO {
    private List<RiSkipLotTmpl> riSkipLotTmplList;

    public List<RiSkipLotTmpl> getRiSkipLotTmplList() {
        return riSkipLotTmplList;
    }

    public void setRiSkipLotTmplList(List<RiSkipLotTmpl> riSkipLotTmplList) {
        this.riSkipLotTmplList = riSkipLotTmplList;
    }

}
