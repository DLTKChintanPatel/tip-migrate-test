// LINT_TAG E27B4263B4592870069D3028BAE5037D1E595B3ECC4C90E16392DAEC67843836
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.CaTypeFactoryCodeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeStdLnRel;
import com.tiptech.tipqadatamodel.domain.CaTypeTaskPlanTemplate;

import java.util.List;

public class CaTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private CaType caType;
    private List<CaApprovals> caTypeApprovalsList;
    private List<CaTypeCategoryCdRel> caTypeCategoryCodeList;
    private List<CaTypeCcCdRel> caTypeCauseCodeList;
    private List<CaTypeCaCdRel> caTypeCorrectCodeList;
    private List<CaTypeDefectLocationRel> caTypeDefectLocationList;
    private List<CaTypeFactoryCodeRel> caTypeFactoryCodeList;
    private List<CaTypeProcessCdRel> caTypeProcessCodeList;
    private List<CaTypeStdLnRel> caTypeStandardTextList;
    private List<CaTypeTaskPlanTemplate> caTypeTaskPlanTemplateList;
    private List<CaTypeRptTypeRel> caTypeReportList;
    private String caTypeCommentText;

    public CaType getCaType() {
        return caType;
    }

    public void setCaType(CaType caType) {
        this.caType = caType;
    }

    public List<CaApprovals> getCaTypeApprovalsList() {
        return caTypeApprovalsList;
    }

    public void setCaTypeApprovalsList(List<CaApprovals> caTypeApprovalsList) {
        this.caTypeApprovalsList = caTypeApprovalsList;
    }

    public List<CaTypeCategoryCdRel> getCaTypeCategoryCodeList() {
        return caTypeCategoryCodeList;
    }

    public void setCaTypeCategoryCodeList(List<CaTypeCategoryCdRel> caTypeCategoryCodeList) {
        this.caTypeCategoryCodeList = caTypeCategoryCodeList;
    }

    public List<CaTypeCcCdRel> getCaTypeCauseCodeList() {
        return caTypeCauseCodeList;
    }

    public void setCaTypeCauseCodeList(List<CaTypeCcCdRel> caTypeCauseCodeList) {
        this.caTypeCauseCodeList = caTypeCauseCodeList;
    }

    public List<CaTypeCaCdRel> getCaTypeCorrectCodeList() {
        return caTypeCorrectCodeList;
    }

    public void setCaTypeCorrectCodeList(List<CaTypeCaCdRel> caTypeCorrectCodeList) {
        this.caTypeCorrectCodeList = caTypeCorrectCodeList;
    }

    public List<CaTypeDefectLocationRel> getCaTypeDefectLocationList() {
        return caTypeDefectLocationList;
    }

    public void setCaTypeDefectLocationList(List<CaTypeDefectLocationRel> caTypeDefectLocationList) {
        this.caTypeDefectLocationList = caTypeDefectLocationList;
    }

    public List<CaTypeFactoryCodeRel> getCaTypeFactoryCodeList() {
        return caTypeFactoryCodeList;
    }

    public void setCaTypeFactoryCodeList(List<CaTypeFactoryCodeRel> caTypeFactoryCodeList) {
        this.caTypeFactoryCodeList = caTypeFactoryCodeList;
    }

    public List<CaTypeProcessCdRel> getCaTypeProcessCodeList() {
        return caTypeProcessCodeList;
    }

    public void setCaTypeProcessCodeList(List<CaTypeProcessCdRel> caTypeProcessCodeList) {
        this.caTypeProcessCodeList = caTypeProcessCodeList;
    }

    public List<CaTypeStdLnRel> getCaTypeStandardTextList() {
        return caTypeStandardTextList;
    }

    public void setCaTypeStandardTextList(List<CaTypeStdLnRel> caTypeStandardTextList) {
        this.caTypeStandardTextList = caTypeStandardTextList;
    }

    public List<CaTypeTaskPlanTemplate> getCaTypeTaskPlanTemplateList() {
        return caTypeTaskPlanTemplateList;
    }

    public void setCaTypeTaskPlanTemplateList(List<CaTypeTaskPlanTemplate> caTypeTaskPlanTemplateList) {
        this.caTypeTaskPlanTemplateList = caTypeTaskPlanTemplateList;
    }

    public List<CaTypeRptTypeRel> getCaTypeReportList() {
        return caTypeReportList;
    }

    public void setCaTypeReportList(List<CaTypeRptTypeRel> caTypeReportList) {
        this.caTypeReportList = caTypeReportList;
    }

    public String getCaTypeCommentText() {
        return caTypeCommentText;
    }

    public void setCaTypeCommentText(String caTypeCommentText) {
        this.caTypeCommentText = caTypeCommentText;
    }
}
