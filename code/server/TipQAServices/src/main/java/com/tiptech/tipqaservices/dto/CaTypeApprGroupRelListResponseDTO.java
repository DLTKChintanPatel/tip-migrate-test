// LINT_TAG 148563E98D3B723EB503983D970CECDF65FFBB1953D7DC8BF9CD42FA5BBCEA68
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeApprGroupRelDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeApprGroupRelListResponseDTO extends BaseDTO{
    List<CaTypeApprGroupRelDTO> caTypeApprGroupRelList;

    public List<CaTypeApprGroupRelDTO> getCaTypeApprGroupRelList() {
        return caTypeApprGroupRelList;
    }

    public void setCaTypeApprGroupRelList(List<CaTypeApprGroupRelDTO> caTypeApprGroupRelList) {
        this.caTypeApprGroupRelList = caTypeApprGroupRelList;
    }

    @Override
    public String toString() {
        return "CaTypeApprGroupRelListResponseDTO{" + "caTypeApprGroupRelList=" + caTypeApprGroupRelList + '}';
    }
    
}
