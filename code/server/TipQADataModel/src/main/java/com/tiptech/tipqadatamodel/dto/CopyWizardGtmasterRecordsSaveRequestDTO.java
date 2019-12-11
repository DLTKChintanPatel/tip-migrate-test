// LINT_TAG 2D653D5E702A139DF8AB6656811E348C15AE16D78921487DD7D6474E9784CDE7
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
