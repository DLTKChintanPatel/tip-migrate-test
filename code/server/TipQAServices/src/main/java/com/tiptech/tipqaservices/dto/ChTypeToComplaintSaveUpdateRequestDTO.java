// LINT_TAG 9B0C81116582E91499EA2A9EFB8CB488B4F8DDD13C97C1F3FB6A4230C33D2DFB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToComplaintSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<ChTypeToComplaint> chTypeToComplaintList;

    public List<ChTypeToComplaint> getChTypeToComplaintList() {
        return chTypeToComplaintList;
    }

    public void setChTypeToComplaintList(List<ChTypeToComplaint> chTypeToComplaintList) {
        this.chTypeToComplaintList = chTypeToComplaintList;
    }
}
