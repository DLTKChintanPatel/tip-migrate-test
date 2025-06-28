// LINT_TAG 17899B1A998933ACDA185C43BD6772CB33CAB69699EBC61C1E3F67C6D135AA49
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import org.springframework.beans.BeanUtils;

public class ChTypeCaTypeDTO extends ChTypeCaTypeRel {
    private String description;

    public ChTypeCaTypeDTO(ChTypeCaTypeRel chTypeCaTypeRel, String description) {
        BeanUtils.copyProperties(chTypeCaTypeRel, this);
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
