// LINT_TAG 6A5E4B845116F7D0AE2B48F5DC0BB37F362BB173FFBA574EB7B9E570065B7833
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
