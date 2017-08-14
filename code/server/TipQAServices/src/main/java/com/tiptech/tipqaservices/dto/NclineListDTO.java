/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Ncline;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NclineListDTO extends NcBaseDTO{
    private List<Ncline> ncLineList;

    public List<Ncline> getNcLineList() {
        return ncLineList;
    }

    public void setNcLineList(List<Ncline> ncLineList) {
        this.ncLineList = ncLineList;
    }
    
}
