// LINT_TAG EDAAFED01019AE4DAAC6C448C2FE7CF4282703518726227CE069B826EE21ECFF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionAttachmentReportDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class RiReportCriteriaDTO {
    // key
    private long riResultPk;
    // header
    private String critCode;
    private String critDesc;
    private Long critRev;
    private String classification;
    private String defectLocation;
    private String referenceLocation;
    // grid
    private String skillLevel;
    private String planCode;
    private BigDecimal aql;
    private BigDecimal sampleSize;
    private BigDecimal rejectQty; // label: as "C"
    private BigDecimal passQty;
    private BigDecimal failQty;
    private String operationStatus;
    //TODO: tool number
    private String measurementReq;
    private String loginId;
    private Date revisionDate;
    private String critType;
    // comments
    private long instMtsn;
    private String instructionComments;
    private Long resultMtsn;
    private String resultComments;
    private long resultAttachmentGrp;
    List<ReceivingInspectionAttachmentReportDTO> resultAttList;
    private long attachmentGrpViewable;
    List<ReceivingInspectionAttachmentReportDTO> viewabletAttList;
    // meaure details
    List<RICriteriaRecordDTO> measureList;


    private List<MemoTextForReportDTO> resultCommentsDTO;
    private List<MemoTextForReportDTO> instructionCommentsDTO;
    private long instAttachmentGrp;
    List<ReceivingInspectionAttachmentReportDTO> instructionAttList;

    public long getRiResultPk() {
        return riResultPk;
    }

    public void setRiResultPk(long riResultPk) {
        this.riResultPk = riResultPk;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }

    public BigDecimal getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(BigDecimal sampleSize) {
        this.sampleSize = sampleSize;
    }

    public BigDecimal getRejectQty() {
        return rejectQty;
    }

    public void setRejectQty(BigDecimal rejectQty) {
        this.rejectQty = rejectQty;
    }

    public BigDecimal getPassQty() {
        return passQty;
    }

    public void setPassQty(BigDecimal passQty) {
        this.passQty = passQty;
    }

    public BigDecimal getFailQty() {
        return failQty;
    }

    public void setFailQty(BigDecimal failQty) {
        this.failQty = failQty;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public String getInstructionComments() {
        return instructionComments;
    }

    public void setInstructionComments(String instructionComments) {
        this.instructionComments = instructionComments;
    }

    public Long getResultMtsn() {
        return resultMtsn;
    }

    public void setResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public String getResultComments() {
        return resultComments;
    }

    public void setResultComments(String resultComments) {
        this.resultComments = resultComments;
    }

    public long getResultAttachmentGrp() {
        return resultAttachmentGrp;
    }

    public void setResultAttachmentGrp(long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }

    public List<ReceivingInspectionAttachmentReportDTO> getResultAttList() {
        return resultAttList;
    }

    public void setResultAttList(List<ReceivingInspectionAttachmentReportDTO> resultAttList) {
        this.resultAttList = resultAttList;
    }

    public long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    public List<ReceivingInspectionAttachmentReportDTO> getViewabletAttList() {
        return viewabletAttList;
    }

    public void setViewabletAttList(List<ReceivingInspectionAttachmentReportDTO> viewabletAttList) {
        this.viewabletAttList = viewabletAttList;
    }

    public List<RICriteriaRecordDTO> getMeasureList() {
        return measureList;
    }

    public void setMeasureList(List<RICriteriaRecordDTO> measureList) {
        this.measureList = measureList;
    }
    
    public void addMeasure(RICriteriaRecordDTO measure) {
        if(measureList == null) {
            measureList = new ArrayList<>();
        }
        measureList.add(measure);
    }


    public List<MemoTextForReportDTO> getResultCommentsDTO() {
        return resultCommentsDTO;
    }

    public void setResultCommentsDTO(List<MemoTextForReportDTO> resultCommentsDTO) {
        this.resultCommentsDTO = resultCommentsDTO;
    }

    public List<MemoTextForReportDTO> getInstructionCommentsDTO() {
        return instructionCommentsDTO;
    }

    public void setInstructionCommentsDTO(List<MemoTextForReportDTO> instructionCommentsDTO) {
        this.instructionCommentsDTO = instructionCommentsDTO;
    }

    public long getInstAttachmentGrp() {
        return instAttachmentGrp;
    }

    public void setInstAttachmentGrp(long instAttachmentGrp) {
        this.instAttachmentGrp = instAttachmentGrp;
    }

    public List<ReceivingInspectionAttachmentReportDTO> getInstructionAttList() {
        return instructionAttList;
    }

    public void setInstructionAttList(List<ReceivingInspectionAttachmentReportDTO> instructionAttList) {
        this.instructionAttList = instructionAttList;
    }
}
