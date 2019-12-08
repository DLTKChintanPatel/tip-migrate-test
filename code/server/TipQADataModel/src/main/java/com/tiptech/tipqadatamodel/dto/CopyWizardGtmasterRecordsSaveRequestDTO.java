// LINT_TAG A4B3F2A8B5CD08F3C9D8649C6FA08A883957C5FBC41AD54060414C2AC1F16940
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
