// LINT_TAG 1FB553ECBB7560C8297D68C02E66D53EEA4A96B48A147E856817C26BD2EB7A13
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelDTO;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmEngChngReqRelSaveDeleteResponseDTO extends BaseDTO {
    CmEngChngReqRelDTO cmEngChngReqRel;
    CmRecord cmRecord;

    public CmEngChngReqRelDTO getCmEngChngReqRel() {
        return cmEngChngReqRel;
    }

    public void setCmEngChngReqRel(CmEngChngReqRelDTO cmEngChngReqRel) {
        this.cmEngChngReqRel = cmEngChngReqRel;
    }

    public CmRecord getCmRecord() {
        return cmRecord;
    }

    public void setCmRecord(CmRecord cmRecord) {
        this.cmRecord = cmRecord;
    }
}
