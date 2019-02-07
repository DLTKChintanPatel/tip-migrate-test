// LINT_TAG A1B1AA7DE28074DBFB780CD69CA00E6503F1BA81E38767C950FA82CFE03CA00E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeProcessCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeProcessCdRelListResponseDTO extends BaseDTO{
    List<CaTypeProcessCdRelDTO> caTypeProcessCdRelList;

    public List<CaTypeProcessCdRelDTO> getCaTypeProcessCdRelList() {
        return caTypeProcessCdRelList;
    }

    public void setCaTypeProcessCdRelList(List<CaTypeProcessCdRelDTO> caTypeProcessCdRelList) {
        this.caTypeProcessCdRelList = caTypeProcessCdRelList;
    }

    @Override
    public String toString() {
        return "CaTypeProcessCdRelListResponseDTO{" + "caTypeProcessCdRelList=" + caTypeProcessCdRelList + '}';
    }
    
}
