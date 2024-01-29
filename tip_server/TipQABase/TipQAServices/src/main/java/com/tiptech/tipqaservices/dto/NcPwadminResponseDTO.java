/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class NcPwadminResponseDTO extends BaseDTO {

    private NcPwadmin ncPwadmin;

    public NcPwadminResponseDTO() {
    }

    public NcPwadmin getNcPwadmin() {
        return ncPwadmin;
    }

    public void setNcPwadmin(NcPwadmin ncPwadmin) {
        this.ncPwadmin = ncPwadmin;
    }

}
