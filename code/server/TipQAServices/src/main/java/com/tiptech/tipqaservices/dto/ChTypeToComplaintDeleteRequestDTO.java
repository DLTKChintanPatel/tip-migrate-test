// LINT_TAG 9EF4285865049FFF3C2481636F52B7F1F8BE62F6C4AFA3612C0E15C7A345C63C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToComplaintDeleteRequestDTO extends BaseRequestDTO {
    private ChTypeToComplaint chTypeToComplaint;

    public ChTypeToComplaint getChTypeToComplaint() {
        return chTypeToComplaint;
    }

    public void setChTypeToComplaint(ChTypeToComplaint chTypeToComplaint) {
        this.chTypeToComplaint = chTypeToComplaint;
    }
}
