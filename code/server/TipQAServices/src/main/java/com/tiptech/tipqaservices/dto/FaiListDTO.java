// LINT_TAG 808099ED33F886797863C37CFE4D3986F3DFB49DE2CE24AABBBB98A77A264BD2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FaiDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class FaiListDTO extends BaseDTO {

    private List<FaiDTO> faiList;

    public FaiListDTO () {
    }

    public List<FaiDTO> getFaiList () {
        return faiList;
    }

    public void setFaiList ( List<FaiDTO> faiList ) {
        this.faiList = faiList;
    }

}
