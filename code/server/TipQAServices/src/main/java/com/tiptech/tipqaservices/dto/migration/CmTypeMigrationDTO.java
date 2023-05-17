package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.*;

import java.util.List;

public class CmTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private CmType cmType;
    private List<CmApprovals> cmTypeApprovalList;
    private List<CmTypeRptTypeRel> CmTypeReportList;
    private List<CmTaskPlanTmplt> cmTypeTaskPlanTemplateList;
    private List<CmTypeCaTypeRel> cmTypeCaTypeList;

    public List<CmTypeCaTypeRel> getCmTypeCaTypeList() {
        return cmTypeCaTypeList;
    }

    public void setCmTypeCaTypeList(List<CmTypeCaTypeRel> cmTypeCaTypeList) {
        this.cmTypeCaTypeList = cmTypeCaTypeList;
    }

    public List<CmTaskPlanTmplt> getCmTypeTaskPlanTemplateList() {
        return cmTypeTaskPlanTemplateList;
    }

    public void setCmTypeTaskPlanTemplateList(List<CmTaskPlanTmplt> cmTypeTaskPlanTemplateList) {
        this.cmTypeTaskPlanTemplateList = cmTypeTaskPlanTemplateList;
    }

    public CmType getCmType() {
        return cmType;
    }

    public void setCmType(CmType cmType) {
        this.cmType = cmType;
    }

    public List<CmApprovals> getCmTypeApprovalList() {
        return cmTypeApprovalList;
    }

    public void setCmTypeApprovalList(List<CmApprovals> cmTypeApprovalList) {
        this.cmTypeApprovalList = cmTypeApprovalList;
    }

    public List<CmTypeRptTypeRel> getCmTypeReportList() {
        return CmTypeReportList;
    }

    public void setCmTypeReportList(List<CmTypeRptTypeRel> cmTypeReportList) {
        CmTypeReportList = cmTypeReportList;
    }
}
