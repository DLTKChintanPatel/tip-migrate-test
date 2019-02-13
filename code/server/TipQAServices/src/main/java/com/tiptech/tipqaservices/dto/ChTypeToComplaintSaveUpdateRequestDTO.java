// LINT_TAG AE89B51A4A2BDCFAD93C7BBC55C3399A6AB2FE7A34AFEA66029B6D44FB2DA85D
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
