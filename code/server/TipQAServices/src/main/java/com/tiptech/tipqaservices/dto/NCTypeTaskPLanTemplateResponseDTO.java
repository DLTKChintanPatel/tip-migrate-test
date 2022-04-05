// LINT_TAG AD8ECABAA2F8E40C36044DA3215DCE75DEBBE2A7FB8A624F59EE6BEF992C006D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class NCTypeTaskPLanTemplateResponseDTO extends BaseDTO {
    private List<NcTypeTaskPlanTemplate> ncTypeTaskPlanTemplates;

    public List<NcTypeTaskPlanTemplate> getNcTypeTaskPlanTemplates() {
        return ncTypeTaskPlanTemplates;
    }

    public void setNcTypeTaskPlanTemplates(List<NcTypeTaskPlanTemplate> ncTypeTaskPlanTemplates) {
        this.ncTypeTaskPlanTemplates = ncTypeTaskPlanTemplates;
    }
}
