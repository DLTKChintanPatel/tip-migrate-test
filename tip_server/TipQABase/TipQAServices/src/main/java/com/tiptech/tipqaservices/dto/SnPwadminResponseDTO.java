/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class SnPwadminResponseDTO extends BaseDTO {

    private SnPwadmin snPwadmin;

    public SnPwadminResponseDTO() {
    }

    public SnPwadmin getSnPwadmin() {
        return snPwadmin;
    }

    public void setSnPwadmin(SnPwadmin snPwadmin) {
        this.snPwadmin = snPwadmin;
    }

}
