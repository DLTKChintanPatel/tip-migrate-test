// LINT_TAG B2C3D4F75CDB5BC88B043B10D84E31755AA568DB213EAECD594C23B7889E9137

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierAddDTO;
import java.util.List;


public class SaveRiSubtierSuppliersRequestDTO extends BaseRequestDTO{
    List<SubtierSupplierAddDTO> subtierSupplierList;

    public SaveRiSubtierSuppliersRequestDTO() {
    }

    public List<SubtierSupplierAddDTO> getSubtierSupplierList() {
        return subtierSupplierList;
    }

    public void setSubtierSupplierList(List<SubtierSupplierAddDTO> subtierSupplierList) {
        this.subtierSupplierList = subtierSupplierList;
    }
    
}
