/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NclineC;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NclineCListDTO extends NcBaseDTO{
    private List<NclineC> ncLineCList;

    public List<NclineC> getNcLineCList() {
        return ncLineCList;
    }

    public void setNcLineCList(List<NclineC> ncLineCList) {
        this.ncLineCList = ncLineCList;
    }
    
}
