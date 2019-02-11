// LINT_TAG 90BFA3B15F721DFAD94E44EFB3182FCEE8D2D3C8018C5F759805C0D7823D29C8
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
