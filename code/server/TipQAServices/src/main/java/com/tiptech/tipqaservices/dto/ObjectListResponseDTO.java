// LINT_TAG 72D72F31D1417611D48B06785C3034E6BDEBA4AE7F9AA9C4BD3D09ECC79E7283
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ObjectListResponseDTO extends BaseDTO{
    
    private List<Object> objectList;

    public List<Object> getObjectList() {
        return objectList;
    }

    public void setObjectList(List<Object> objectList) {
        this.objectList = objectList;
    }

}
