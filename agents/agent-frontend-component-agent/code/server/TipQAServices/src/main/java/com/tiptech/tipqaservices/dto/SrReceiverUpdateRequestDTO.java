// LINT_TAG D1AC2C8C894D1711A46CE70E96765CF469B6A48B75D5AF7ECF4771D5DE30B69B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class SrReceiverUpdateRequestDTO extends BaseRequestDTO {
    private SrReceiver srReceiverRecord;
    private boolean isNew;

    public SrReceiver getSrReceiverRecord() {
        return srReceiverRecord;
    }

    public void setSrReceiverRecord(SrReceiver srReceiverRecord) {
        this.srReceiverRecord = srReceiverRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
