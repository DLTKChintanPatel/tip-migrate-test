// LINT_TAG BA0BA00FF1A6110171DDE0D59F61DE386B2F6FDA9B4B3112B901EAF3991ED9B4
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
