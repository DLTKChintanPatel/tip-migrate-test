// LINT_TAG B4228B65DEB3D4FF958CB88B54139B70AC67BBDB9D1D3409B5DAF2AA58C6BA4A

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;

import java.util.List;

/**
 *
 * @author Anand
 */
public class ApqListResponseDTO extends BaseDTO {
    
    private List<ApqListResultDTO> apqResultDTOList;
    private ApqPwadmin apqPwadmin;

    public List<ApqListResultDTO> getApqResultDTOList() {
        return apqResultDTOList;
    }

    public void setApqResultDTOList(List<ApqListResultDTO> apqResultDTOList) {
        this.apqResultDTOList = apqResultDTOList;
    }

    public ApqPwadmin getApqPwadmin() {
        return apqPwadmin;
    }

    public void setApqPwadmin(ApqPwadmin apqPwadmin) {
        this.apqPwadmin = apqPwadmin;
    }
}
