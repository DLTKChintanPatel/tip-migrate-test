// LINT_TAG 2C9CB51A3431D405D7241602C07FCBFC4DCFCC7B34D8F6BBF6A39E80BDD700ED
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
