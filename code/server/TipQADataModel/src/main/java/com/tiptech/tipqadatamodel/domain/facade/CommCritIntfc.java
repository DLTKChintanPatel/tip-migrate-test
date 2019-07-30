// LINT_TAG 5CF7457CA8C0E8EC620AD443035B079D62186D023C510E4027ACAF1D7CD20E8F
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
    
    public String getInspectionLevel();
    
}
