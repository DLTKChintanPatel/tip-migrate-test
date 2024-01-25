// LINT_TAG AAC1F3966E6BA28BC0E67DA1D2CF50D9DD52EA9FF1B656D354EEAB65F1E03181
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.List;

public class NCLetterDTO {
    
    private String ncLetter;
    private Long lineQty;
    private Long defectQty;
    private String defectCode;
    private String defLongDesc;
    private String processCode;
    private String processDesc;
    private String defectLocation;
    private String dispPn;
    private String dispPnSn;
    private String referenceDesignator;
    private Long childDocNcsn;
    private Long dispQty;
    private BigDecimal costOfQuality;
    private String disposition;
    private String disLongDesc;
    private String causeCode;
    private String causeLongDesc;
    private String detailTaskPlanReq;
    private Long physicalQty;
    private Long dispMtsn;
    private Long closeMtsn;
    private Long attachmentGrp;
    private Long ncLineClsPk;
    private Long lineNumber;
    private List<String> serialNumbers;
    private Long nclineMtsn;//Added NCLetter query updateRelation.
    private Long nclineAttachmentGrp;//Added NCLetter query updateRelation.
    private Long nclinedAttachmentGroup;//Added NCLetter query updateRelation.
    private String childStatus;//Added NCLetter query updateRelation.
    private Long revision;  //JPC 4/6/16 nc letter revision. 

    public NCLetterDTO(Object[] queryResult){
        this.ncLetter = (String)queryResult[0];
        if (queryResult[1] != null) {
            this.lineQty = ((BigDecimal)queryResult[1]).longValue();
        }
        if (queryResult[2] != null) {
            this.defectQty = ((BigDecimal)queryResult[2]).longValue();
        }
        this.defectCode = (String)queryResult[3];
        this.defLongDesc = (String)queryResult[4];
        this.processCode = (String)queryResult[5];
        this.processDesc = (String)queryResult[6];
        this.defectLocation = (String)queryResult[7];
        this.dispPn = (String)queryResult[8];
        this.dispPnSn = (String)queryResult[9];
        this.referenceDesignator = (String)queryResult[10];
        if (queryResult[11] != null) {
            this.childDocNcsn = ((BigDecimal)queryResult[11]).longValue();
        }
        if (queryResult[12] != null) {
            this.dispQty = ((BigDecimal)queryResult[12]).longValue();
        }
        if (queryResult[13] != null) {
            this.costOfQuality = (BigDecimal)queryResult[13];
        }
        this.disposition = (String)queryResult[14];
        this.disLongDesc = (String)queryResult[15];
        this.causeCode = (String)queryResult[16];
        this.causeLongDesc = (String)queryResult[17];
        this.detailTaskPlanReq = (String)queryResult[18];
        if (queryResult[19] != null) {
            this.physicalQty = ((BigDecimal)queryResult[19]).longValue();
        }
        if (queryResult[20] != null) {
            this.dispMtsn = ((BigDecimal)queryResult[20]).longValue();
        }
        if (queryResult[21] != null) {
            this.closeMtsn = ((BigDecimal)queryResult[21]).longValue();
        }
        if (queryResult[22] != null) {
            this.attachmentGrp = ((BigDecimal)queryResult[22]).longValue();
        }
        if (queryResult[23] != null) {
            this.ncLineClsPk = ((BigDecimal)queryResult[23]).longValue();
        }
        if (queryResult[24] != null) {
            this.lineNumber = ((BigDecimal)queryResult[24]).longValue();
        }
        this.serialNumbers = null;//Is filled in later.
        if (queryResult[25] != null) {
            this.nclineMtsn = ((BigDecimal)queryResult[25]).longValue();//Added NCLetter query updateRelation.
        }
        if (queryResult[26] != null) {
            this.nclineAttachmentGrp = ((BigDecimal)queryResult[26]).longValue();//Added NCLetter query updateRelation.
        }
        if (queryResult[27] != null) {
            this.nclinedAttachmentGroup = ((BigDecimal)queryResult[27]).longValue();//Added NCLetter query updateRelation.
        }
        this.childStatus = (String)queryResult[28];//Added NCLetter query updateRelation.
        if (queryResult[29] != null) {
            this.revision = ((BigDecimal)queryResult[29]).longValue();   //JPC 4/6/16 
        }
    }
    
    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineQty() {
        return lineQty;
    }

    public void setLineQty(Long lineQty) {
        this.lineQty = lineQty;
    }

    public Long getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(Long defectQty) {
        this.defectQty = defectQty;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefLongDesc() {
        return defLongDesc;
    }

    public void setDefLongDesc(String defLongDesc) {
        this.defLongDesc = defLongDesc;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDesc() {
        return processDesc;
    }

    public void setProcessDesc(String processDesc) {
        this.processDesc = processDesc;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getDispPn() {
        return dispPn;
    }

    public void setDispPn(String dispPn) {
        this.dispPn = dispPn;
    }

    public String getDispPnSn() {
        return dispPnSn;
    }

    public void setDispPnSn(String dispPnSn) {
        this.dispPnSn = dispPnSn;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

    public Long getChildDocNcsn() {
        return childDocNcsn;
    }

    public void setChildDocNcsn(Long childDocNcsn) {
        this.childDocNcsn = childDocNcsn;
    }

    public Long getDispQty() {
        return dispQty;
    }

    public void setDispQty(Long dispQty) {
        this.dispQty = dispQty;
    }

    public BigDecimal getCostOfQuality() {
        return costOfQuality;
    }

    public void setCostOfQuality(BigDecimal costOfQuality) {
        this.costOfQuality = costOfQuality;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getDisLongDesc() {
        return disLongDesc;
    }

    public void setDisLongDesc(String disLongDesc) {
        this.disLongDesc = disLongDesc;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getCauseLongDesc() {
        return causeLongDesc;
    }

    public void setCauseLongDesc(String causeLongDesc) {
        this.causeLongDesc = causeLongDesc;
    }

    public String getDetailTaskPlanReq() {
        return detailTaskPlanReq;
    }

    public void setDetailTaskPlanReq(String detailTaskPlanReq) {
        this.detailTaskPlanReq = detailTaskPlanReq;
    }

    public Long getPhysicalQty() {
        return physicalQty;
    }

    public void setPhysicalQty(Long physicalQty) {
        this.physicalQty = physicalQty;
    }

    public Long getDispMtsn() {
        return dispMtsn;
    }

    public void setDispMtsn(Long dispMtsn) {
        this.dispMtsn = dispMtsn;
    }

    public Long getCloseMtsn() {
        return closeMtsn;
    }

    public void setCloseMtsn(Long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Long getNcLineClsPk() {
        return ncLineClsPk;
    }

    public void setNcLineClsPk(Long ncLineClsPk) {
        this.ncLineClsPk = ncLineClsPk;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public Long getNclineMtsn() {
        return nclineMtsn;
    }

    public void setNclineMtsn(Long nclineMtsn) {
        this.nclineMtsn = nclineMtsn;
    }

    public Long getNclineAttachmentGrp() {
        return nclineAttachmentGrp;
    }

    public void setNclineAttachmentGrp(Long nclineAttachmentGrp) {
        this.nclineAttachmentGrp = nclineAttachmentGrp;
    }

    public Long getNclinedAttachmentGroup() {
        return nclinedAttachmentGroup;
    }

    public void setNclinedAttachmentGroup(Long nclinedAttachmentGroup) {
        this.nclinedAttachmentGroup = nclinedAttachmentGroup;
    }

    public String getChildStatus() {
        return childStatus;
    }

    public void setChildStatus(String childStatus) {
        this.childStatus = childStatus;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }
}
