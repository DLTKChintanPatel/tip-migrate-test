// LINT_TAG B7DEFB284EFF4913138EFF336201F30A9F5D499D501F64A4E88295189A47F010
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToSource;
import org.springframework.beans.BeanUtils;

public class ChTypeToSourceDTO extends ChTypeToSource {
    private String description;

    public ChTypeToSourceDTO(ChTypeToSource chTypeToSource, String description) {
        BeanUtils.copyProperties(chTypeToSource, this);
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
