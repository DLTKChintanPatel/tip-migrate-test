/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NclineCls;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NclineClsListDTO extends NcBaseDTO{
    private List<NclineCls> ncLineClsList;

    public List<NclineCls> getNcLineClsList() {
        return ncLineClsList;
    }

    public void setNcLineClsList(List<NclineCls> ncLineClsList) {
        this.ncLineClsList = ncLineClsList;
    }
    
}
