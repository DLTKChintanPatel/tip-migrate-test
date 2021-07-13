// LINT_TAG C0E93FBC86FA51A207974E3E447BD64F342EFDF9270F7F197E7787313017E01D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ExportTypeListResponseDTO extends BaseDTO{

    public List <String> dmTypeList;

    public List<String> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<String> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }
}
