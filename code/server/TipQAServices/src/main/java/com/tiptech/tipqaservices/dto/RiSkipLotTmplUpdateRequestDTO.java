// LINT_TAG C8F38A5399CDCF523C84CDAD49664A95F91B7BF637D57D1CDEF30B5724779873
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSkipLotTmpl;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiSkipLotTmplUpdateRequestDTO extends BaseRequestDTO {
    private RiSkipLotTmpl riSkipLotTmplRecord;
    private boolean isNew;
    private boolean isReactivating;

    public RiSkipLotTmpl getRiSkipLotTmplRecord() {
        return riSkipLotTmplRecord;
    }

    public void setRiSkipLotTmplRecord(RiSkipLotTmpl riSkipLotTmplRecord) {
        this.riSkipLotTmplRecord = riSkipLotTmplRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
    }
}
