// LINT_TAG 6909205D96939A82EAEA2E9D69BC3825F19AAA34F7AC13F7E0C6C0235AEF916B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;

/**
 *
 * @author Paul
 */
public class NcTypeRecResponseDTO extends BaseDTO {

    private NcTypeExtDTO ncType;

    public NcTypeRecResponseDTO() {
    }

    public NcTypeExtDTO getNcType() {
        return ncType;
    }

    public void setNcType(NcTypeExtDTO ncType) {
        this.ncType = ncType;
    }

}
