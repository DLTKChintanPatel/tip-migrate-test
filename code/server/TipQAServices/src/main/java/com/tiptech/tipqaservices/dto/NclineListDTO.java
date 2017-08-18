/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NclineListDTO extends NcBaseDTO{
    private List<Ncline> ncLineList;
    private List<NcSerialCreateDTO> serialCreate;

    public List<Ncline> getNcLineList() {
        return ncLineList;
    }

    public void setNcLineList(List<Ncline> ncLineList) {
        this.ncLineList = ncLineList;
    }

    public List<NcSerialCreateDTO> getSerialCreate() {
        return serialCreate;
    }

    public void setSerialCreate(List<NcSerialCreateDTO> serialCreate) {
        this.serialCreate = serialCreate;
    }
    
    
}
