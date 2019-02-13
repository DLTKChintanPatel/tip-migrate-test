// LINT_TAG DE5AB5EC78A66382E4CE59E3325B2D0D4844077C2405BD376FD6DE4D6E99432B
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import org.springframework.beans.BeanUtils;

public class ChTypeToComplaintDTO extends ChTypeToComplaint {
    private String description;

    public ChTypeToComplaintDTO(ChTypeToComplaint chTypeToComplaint, String description) {
        BeanUtils.copyProperties(chTypeToComplaint, this);
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
