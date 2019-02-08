package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Rich
 */
public class SnPwAdminResponseDTO extends BaseDTO {

    private SnPwadmin snPwadmin;
    
    public SnPwadmin getSnPwadmin() {
        return snPwadmin;
    }

    public void setSnPwadmin(SnPwadmin snPwadmin) {
        this.snPwadmin = snPwadmin;
    }

    @Override
    public String toString() {
        return "SnPwAdminResponseDTO{" + "snPwadmin=" + snPwadmin + '}';
    }
    
}
