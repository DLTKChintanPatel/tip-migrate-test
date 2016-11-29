package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnRefDesignatorDTO;
import java.util.List;

public class ComponentRefDesFromBOMResponseDTO extends BaseDTO{
    List<SnRefDesignatorDTO> snRefDesignators;

    public List<SnRefDesignatorDTO> getSnRefDesignators() {
        return snRefDesignators;
    }

    public void setSnRefDesignators(List<SnRefDesignatorDTO> snRefDesignators) {
        this.snRefDesignators = snRefDesignators;
    }
}
