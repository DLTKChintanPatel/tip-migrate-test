// LINT_TAG 530A11EAB7589F612AC973DDAE7FC6563078064C7B88501EC47E8C0D7C9A31B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransRecordDTO;

public class GtTransSaveResponseDTO extends BaseDTO {
    GtTransRecordDTO gtTransRecord;

    public GtTransRecordDTO getGtTransRecord() {
        return gtTransRecord;
    }

    public void setGtTransRecord(GtTransRecordDTO gtTransRecord) {
        this.gtTransRecord = gtTransRecord;
    }
}
