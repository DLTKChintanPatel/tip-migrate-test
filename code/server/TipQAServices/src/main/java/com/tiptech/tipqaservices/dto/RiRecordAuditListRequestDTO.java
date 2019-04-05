// LINT_TAG 8B8D3737290E8BF4D8E6E01F96B14263DF71759893D6F72736FF57FA46F31275
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Paul
 */
public class RiRecordAuditListRequestDTO extends BaseRequestDTO {

    private Long risn;

    public RiRecordAuditListRequestDTO() {
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

}
