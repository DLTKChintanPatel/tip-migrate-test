// LINT_TAG 345993C4D659F4D961F206DCB0785AD680F7030580E2F40A74EBA5F06382FF29
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqaservices.dto.GUiLayoutDTO;

import java.util.List;

public class ApqTypeMigrationDTO {
    private ApqType apqType;
    private List<ApqApprovals> apqApprovals;
    private List<ApqTaskPlanTmplt> apqTaskPlanTmpltList;
    private List<ApqTypeRptTypeRel> apqTypeRptTypeRelList;
    private GUiCustomRecords gUiCustomRecords;
    private List<GUiRecordsToElements> gUiRecordsToElementsList;
    private List<GUiLayoutDTO> gUiLayoutList;
    String apqTypeCommentText;

    public ApqType getApqType() {
        return apqType;
    }

    public void setApqType(ApqType apqType) {
        this.apqType = apqType;
    }

    public List<ApqApprovals> getApqApprovals() {
        return apqApprovals;
    }

    public void setApqApprovals(List<ApqApprovals> apqApprovals) {
        this.apqApprovals = apqApprovals;
    }

    public List<ApqTaskPlanTmplt> getApqTaskPlanTmpltList() {
        return apqTaskPlanTmpltList;
    }

    public void setApqTaskPlanTmpltList(List<ApqTaskPlanTmplt> apqTaskPlanTmpltList) {
        this.apqTaskPlanTmpltList = apqTaskPlanTmpltList;
    }

    public List<ApqTypeRptTypeRel> getApqTypeRptTypeRelList() {
        return apqTypeRptTypeRelList;
    }

    public void setApqTypeRptTypeRelList(List<ApqTypeRptTypeRel> apqTypeRptTypeRelList) {
        this.apqTypeRptTypeRelList = apqTypeRptTypeRelList;
    }

    public GUiCustomRecords getgUiCustomRecords() {
        return gUiCustomRecords;
    }

    public void setgUiCustomRecords(GUiCustomRecords gUiCustomRecords) {
        this.gUiCustomRecords = gUiCustomRecords;
    }

    public List<GUiRecordsToElements> getgUiRecordsToElementsList() {
        return gUiRecordsToElementsList;
    }

    public void setgUiRecordsToElementsList(List<GUiRecordsToElements> gUiRecordsToElementsList) {
        this.gUiRecordsToElementsList = gUiRecordsToElementsList;
    }

    public List<GUiLayoutDTO> getgUiLayoutList() {
        return gUiLayoutList;
    }

    public void setgUiLayoutList(List<GUiLayoutDTO> gUiLayoutList) {
        this.gUiLayoutList = gUiLayoutList;
    }

    public String getApqTypeCommentText() {
        return apqTypeCommentText;
    }

    public void setApqTypeCommentText(String apqTypeCommentText) {
        this.apqTypeCommentText = apqTypeCommentText;
    }
}
