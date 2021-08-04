// LINT_TAG 7E60C43C5794C5321F1F28DAEEA4DF1FBC4ED1EFB938F816936C68E0A6794299
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanTmplt;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;

import java.util.List;

public class ApqTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private ApqType apqType;
    private List<ApqApprovals> apqApprovals;
    private List<ApqTaskPlanTmplt> apqTaskPlanTmpltList;
    private List<ApqTypeRptTypeRel> apqTypeRptTypeRelList;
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

    public String getApqTypeCommentText() {
        return apqTypeCommentText;
    }

    public void setApqTypeCommentText(String apqTypeCommentText) {
        this.apqTypeCommentText = apqTypeCommentText;
    }
}
