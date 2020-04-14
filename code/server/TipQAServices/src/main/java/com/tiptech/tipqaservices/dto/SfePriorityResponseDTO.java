// LINT_TAG 3BEC65F58590234854ECD935F83E09A665D88E60D088F24541A182D884C2CBFC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfePriority;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SfePriorityResponseDTO extends BaseDTO {
    private SfePriority sfePriority;

    public SfePriority getSfePriority() {
        return sfePriority;
    }

    public void setSfePriority(SfePriority sfePriority) {
        this.sfePriority = sfePriority;
    }
}
