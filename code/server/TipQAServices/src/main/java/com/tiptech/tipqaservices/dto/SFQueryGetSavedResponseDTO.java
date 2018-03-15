/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QSavedQueryDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SFQueryGetSavedResponseDTO extends BaseDTO {

    private List<QSavedQueryDTO> woList;
    private List<QSavedQueryDTO> tiList;

    public SFQueryGetSavedResponseDTO () {
    }

    public List<QSavedQueryDTO> getWoList () {
        return woList;
    }

    public void setWoList ( List<QSavedQueryDTO> woList ) {
        this.woList = woList;
    }

    public List<QSavedQueryDTO> getTiList () {
        return tiList;
    }

    public void setTiList ( List<QSavedQueryDTO> tiList ) {
        this.tiList = tiList;
    }

}
