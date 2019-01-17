// LINT_TAG 2AFB6172006E503FA5405FD3AFD7BB78CF1F40EFEA729E93686A6A26CC98108C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author tab
 */
public class SrReceiverUpdateResponseDTO extends BaseDTO {
    private SrReceiver srReceiverRecord;

    public SrReceiver getSrReceiverRecord() {
        return srReceiverRecord;
    }

    public void setSrReceiverRecord(SrReceiver srReceiverRecord) {
        this.srReceiverRecord = srReceiverRecord;
    }
}
