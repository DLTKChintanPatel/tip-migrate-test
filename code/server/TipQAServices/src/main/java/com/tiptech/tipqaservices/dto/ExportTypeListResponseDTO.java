// LINT_TAG B7B1E65C430ABEDED197F496074673EA2FB87E1644FEC819B8758A51A919EDFF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ExportTypeListResponseDTO extends BaseDTO {

    private List <String> dmTypeList;

    public List<String> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<String> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }
}
