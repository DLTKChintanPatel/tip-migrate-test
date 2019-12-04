// LINT_TAG EAB68E9E3E8B1DB13C2CDFA7E716D2DCE948EBD8F8B5B5E3C85AD80AB5A193D7
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class CopyWizardGtmasterRecordsSaveRequestDTO extends BaseRequestDTO {

    private List<GtMasterRequestDTO> copyWizardGtMasterRecordList;

    public List<GtMasterRequestDTO> getCopyWizardGtMasterRecordList() {
        return copyWizardGtMasterRecordList;
    }

    public void setCopyWizardGtMasterRecordList(List<GtMasterRequestDTO> copyWizardGtMasterRecordList) {
        this.copyWizardGtMasterRecordList = copyWizardGtMasterRecordList;
    }
}
