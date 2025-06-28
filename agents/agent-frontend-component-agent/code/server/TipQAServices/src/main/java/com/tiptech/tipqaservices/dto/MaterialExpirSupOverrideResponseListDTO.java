// LINT_TAG 496FBE513C0553DD73569765FE04FC1CA54D7002D8CF03C9B5E17C44E6DBAE7C

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class MaterialExpirSupOverrideResponseListDTO extends BaseDTO{
    private List<MaterialExpirSupOverride> materialExpirSupOverrideList;

    public List<MaterialExpirSupOverride> getMaterialExpirSupOverrideList() {
        return materialExpirSupOverrideList;
    }

    public void setMaterialExpirSupOverrideList(List<MaterialExpirSupOverride> materialExpirSupOverrideList) {
        this.materialExpirSupOverrideList = materialExpirSupOverrideList;
    }
}
