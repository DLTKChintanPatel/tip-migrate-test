// LINT_TAG 5A6A0D46B8FCD7EC91FDBAC065D6E67D8E0BCBE9F0C13DF1996CFCF7AF1060D8
package com.tiptech.tipqadatamodel.domain.facade;

import java.math.BigDecimal;

/**
 *
 * @author Anand
 */
public interface CommCritIntfc {
    
    public long getPk();

    public void setPk(long pk);

    public String getCritCode();

    public void setCritCode(String critCode);
        
    public Long getCritRev();

    public void setCritRev(Long critRev);

    public String getCritDesc();

    public void setCritDesc(String critDesc);
    
    public String getMeasurementReq();

    public void setMeasurementReq(String measurementReq);

    public String getWhoModified();

    public void setWhoModified(String whoModified);

    public BigDecimal getSpecMin();

    public void setSpecMin(BigDecimal specMin);

    public BigDecimal getSpecMax();

    public void setSpecMax(BigDecimal specMax);

    public BigDecimal getTarget();

    public void setTarget(BigDecimal target);

    public String getPlanCode();

    public void setPlanCode(String planCode);

    public Long getPercentQty();

    public void setPercentQty(Long percentQty);

    public String getSkillLevel();

    public void setSkillLevel(String skillLevel);

    public long getAttachmentGrp();

    public void setAttachmentGrp(long attachmentGrp);

    public String getBusinessUnit();

    public void setBusinessUnit(String businessUnit);

    public String getMeasurementType();

    public void setMeasurementType(String measurementType);

    public String getToleranceType();

    public void setToleranceType(String toleranceType);

    public String getPreloadQtyType();

    public void setPreloadQtyType(String preloadQtyType);

    public Long getNumberRowsPerPiece();

    public void setNumberRowsPerPiece(Long numberRowsPerPiece);

    public long getAttachmentGrpViewable();

    public void setAttachmentGrpViewable(long attachmentGrpViewable);

    public Long getInstMtsn();

    public void setInstMtsn(Long instMtsn);
    
    public BigDecimal getAql();

    public void setAql(BigDecimal aql);
    
    public long getAttachmentGrpTemplate();

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate);
    
    public String getToolNumbersRequired();
    
    public void setToolNumbersRequired(String toolNumbersRequired);
    
    public Long getMinimumNumberToolsRequired();
    
    public void setMinimumNumberToolsRequired(Long minimumNumberToolsRequired);
    
    public String getClassification();
    
    public void setClassification(String classification);
    
    public void setInspectionLevel(String inspectionLevel);

    public void setGdtPrimary(String gdtPrimary);

    public String getGdtPrimary();
    
    public String getInspectionLevel();

    public String getGdtDescription();

    public void setGdtDescription(String gdtDescription);

    public BigDecimal getNegativeTolerance();

    public void setNegativeTolerance(BigDecimal negativeTolerance);

    public BigDecimal getBilateralTolerance();

    public void setBilateralTolerance(BigDecimal bilateralTolerance);

    public BigDecimal getPositiveTolerance();

    public void setPositiveTolerance(BigDecimal positiveTolerance);

    public String getUnits2();

    public void setUnits2(String units2);
    
}
