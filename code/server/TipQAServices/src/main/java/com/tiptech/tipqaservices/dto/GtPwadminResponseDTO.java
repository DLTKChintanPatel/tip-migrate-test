// LINT_TAG E503257702ADDDFE3C02CBE0D05DD8DF68852207FDAEE2B44AF5B1C2FA1C832A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class GtPwadminResponseDTO extends BaseDTO {

    private GtPwadmin gtPwadmin;

    public GtPwadminResponseDTO() {
    }

    public GtPwadmin getGtPwadmin() {
        return gtPwadmin;
    }

    public void setGtPwadmin(GtPwadmin gtPwadmin) {
        this.gtPwadmin = gtPwadmin;
    }

    @Override
    public String toString() {
        return "GtPwadminResponseDTO{" + "gtPwadmin=" + gtPwadmin + '}';
    }

    
}
