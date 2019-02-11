// LINT_TAG F350CEA174C76C39811740E5C54225BF3F78F76389C839A7320D18D0ACCE6EB7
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
