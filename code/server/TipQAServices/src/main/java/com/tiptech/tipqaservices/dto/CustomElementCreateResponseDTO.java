// LINT_TAG 53E0DDF6DBC2BFFF10BD277D2B0391873BD38A1A015263BD2162C2E1D8520CF5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

//import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CustomElementCreateResponseDTO extends BaseDTO {

    private CustomElementDTO element;
//    private GUiCustomRecords customRecordDetail;
    private boolean success;

    public CustomElementDTO getElement() {
        return element;
    }

    public void setElement(CustomElementDTO element) {
        this.element = element;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

//    public GUiCustomRecords getCustomRecordDetail() {
//        return customRecordDetail;
//    }
//
//    public void setCustomRecordDetail(GUiCustomRecords customRecordDetail) {
//        this.customRecordDetail = customRecordDetail;
//    }

}
