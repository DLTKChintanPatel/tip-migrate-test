// LINT_TAG DA3B01837869227C74EE6414FBEFA202B6E0BC276F4497F11B4AAF0935AF5514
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
