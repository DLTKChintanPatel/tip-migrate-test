// LINT_TAG B22F8899D57393828FC3FA5F0257264EF93C6CF227D97626C572EF80CCFE1A7C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;
import java.util.Objects;
import static java.util.Objects.isNull;
import org.apache.commons.lang.StringUtils;

/**
 *
 * @author mob
 */
public class InspectionPlanDTO extends BaseDTO {
    private String critCode;
    private String critDesc;
    private String critType;
    private Long critRev;
    private String skillLevel;
    private String planCode;  //method
    private BigDecimal aql;
    private BigDecimal sampleSize;
    private String measurementReq;
    private String manufacturer;
    private long instMtsn;
    private String receiverNum;
    private Long critCodeOrder;
    private String inspectionLevel;
    private String defectLocation;
    private String classification;
    private String critStatus;
    private String componentPartNumber;
    private String componentPartDesc;
    private String referenceLocation;
    private String whoModified;
    private Date critDate;
    private String businessUnit;
    private long attachmentGrp;
    private long attachmentGrpTemplate;
    private long attachmentGrpViewable;
    private String preloadQtyType;
    private Long critSn;
    private Long critGroupOrder;

    public InspectionPlanDTO(Object[] item) {
        this.critCode = (String)item[0];
        this.critDesc = (String)item[1];
        this.critType = Character.toString((char) item[2]);
        if (!isNull(item[3])) {
            this.critRev = ((BigDecimal)item[3]).longValue();
        }
        this.skillLevel = (String)item[4];
        this.planCode = (String)item[5];
        this.aql = (BigDecimal)item[6];
        if (!isNull(item[7])) {
            this.sampleSize = ((BigDecimal)item[7]);
        }
        this.measurementReq = (String)item[8];
        if (!isNull(item[9])) {
            this.manufacturer = (String)item[9];
        }
        if (!isNull(item[10])) {
            long mtsn = ((BigDecimal)item[10]).longValue();
            this.instMtsn = mtsn;
        }
        if (!isNull(item[11])) {
            this.receiverNum = (String)item[11];
        }
        if (!isNull(item[12])) {
            this.critCodeOrder = ((BigDecimal)item[12]).longValue();
        }
        this.inspectionLevel = (String)item[13];
        this.defectLocation = (String)item[14];
        this.classification = (String)item[15];
        this.critStatus = (String)item[16];
        this.componentPartNumber = (String)item[17];
        this.componentPartDesc = (String)item[18];
        this.referenceLocation = (String)item[19];
        this.whoModified = (String)item[20];
        if (!isNull(item[21])) {
            this.critDate = (Date)item[21];
        }
        this.businessUnit = (String)item[22];
        this.attachmentGrp = ((Number)item[23]).longValue();
        this.attachmentGrpTemplate = ((Number)item[24]).longValue();
        this.attachmentGrpViewable = ((Number)item[25]).longValue();
        this.preloadQtyType = (String)item[26];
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

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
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

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }
    
    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public String getCritStatus() {
        return critStatus;
    }

    public void setCritStatus(String critStatus) {
        this.critStatus = critStatus;
    }

    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    public String getComponentPartDesc() {
        return componentPartDesc;
    }

    public void setComponentPartDesc(String componentPartDesc) {
        this.componentPartDesc = componentPartDesc;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getCritDate() {
        return critDate;
    }

    public void setCritDate(Date critDate) {
        this.critDate = critDate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String bBusinessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPreloadQtyType() {
        return preloadQtyType;
    }

    public void setPreloadQtyType(String preloadQtyType) {
        this.preloadQtyType = preloadQtyType;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }

    public long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    public Long getCritGroupOrder() {
        return critGroupOrder;
    }

    public void setCritGroupOrder(Long critGroupOrder) {
        this.critGroupOrder = critGroupOrder;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 59 * hash + Objects.hashCode(this.critCode);
        hash = 59 * hash + Objects.hashCode(this.critDesc);
        hash = 59 * hash + Objects.hashCode(this.critRev);
        hash = 59 * hash + Objects.hashCode(this.skillLevel);
        hash = 59 * hash + Objects.hashCode(this.planCode);
        hash = 59 * hash + Objects.hashCode(this.aql);
        hash = 59 * hash + Objects.hashCode(this.sampleSize);
        hash = 59 * hash + Objects.hashCode(this.measurementReq);
        hash = 59 * hash + Objects.hashCode(this.manufacturer);
        hash = 59 * hash + (int)(this.instMtsn ^ (this.instMtsn >>> 32));
        hash = 59 * hash + Objects.hashCode(this.receiverNum);
        hash = 59 * hash + Objects.hashCode(this.critCodeOrder);
        hash = 59 * hash + Objects.hashCode(this.inspectionLevel);
        hash = 59 * hash + Objects.hashCode(this.defectLocation);
        hash = 59 * hash + Objects.hashCode(this.classification);
        hash = 59 * hash + Objects.hashCode(this.critStatus);
        hash = 59 * hash + Objects.hashCode(this.componentPartNumber);
        hash = 59 * hash + Objects.hashCode(this.componentPartDesc);
        hash = 59 * hash + Objects.hashCode(this.referenceLocation);
        hash = 59 * hash + Objects.hashCode(this.whoModified);
        hash = 59 * hash + Objects.hashCode(this.critDate);
        hash = 59 * hash + Objects.hashCode(this.businessUnit);
        hash = 59 * hash + (int)(this.attachmentGrp ^ (this.attachmentGrp >>> 32));
        hash = 59 * hash + (int)(this.attachmentGrpTemplate ^ (this.attachmentGrpTemplate >>> 32));
        hash = 59 * hash + (int)(this.attachmentGrpViewable ^ (this.attachmentGrpViewable >>> 32));
        hash = 59 * hash + Objects.hashCode(this.preloadQtyType);
        hash = 59 * hash + Objects.hashCode(this.critSn);
        hash = 59 * hash + Objects.hashCode(this.critGroupOrder);
        return hash;
    }
    
    @Override
    public boolean equals(Object obj) {
        if (obj == null) {
            return false;
        }
        if(!"com.tiptech.tipqadatamodel.dto.InspectionPlanDTO".equals(obj.getClass().getName())) {
            return false;
        }
        InspectionPlanDTO o = (InspectionPlanDTO)obj;
        if (!StringUtils.equals(o.getCritCode(), this.critCode)) {
            return false;
        }
        if (!StringUtils.equals(o.getCritDesc(), this.critDesc)) {
            return false;
        }
        if (o.getCritRev() != this.critRev) {
            return false;
        }
        if (!StringUtils.equals(o.getSkillLevel(), this.skillLevel)) {
            return false;
        }
        if (!StringUtils.equals(o.getPlanCode(), this.planCode)) {
            return false;
        }
        if ( this.aql != null ) {
            if (o.getAql() == null) {
                return false;
            }
            if ( !this.aql.equals(o.getAql())) {
                return false;
            }
        } else if (o.getAql() != null) {
            return false;
        }
        if ( this.sampleSize != null ) {
            if (o.getSampleSize() == null) {
                return false;
            }
            if ( !this.sampleSize.equals(o.getSampleSize())) {
                return false;
            }
        } else if (o.getSampleSize() != null) {
            return false;
        }
        if (!StringUtils.equals(o.getMeasurementReq(), this.measurementReq)) {
            return false;
        }
        if (!StringUtils.equals(o.getManufacturer(), this.manufacturer)) {
            return false;
        }
        if (o.getInstMtsn() != this.instMtsn) {
            return false;
        }
        if (!StringUtils.equals(o.getReceiverNum(), this.receiverNum)) {
            return false;
        }
        if ( this.critCodeOrder != null ) {
            if (o.getCritCodeOrder() == null) {
                return false;
            }
            if ( !this.critCodeOrder.equals(o.getCritCodeOrder())) {
                return false;
            }
        } else if (o.getCritCodeOrder() != null) {
            return false;
        }
        if (!StringUtils.equals(o.getInspectionLevel(), this.inspectionLevel)) {
            return false;
        }
        if (!StringUtils.equals(o.getDefectLocation(), this.defectLocation)) {
            return false;
        }
        if (!StringUtils.equals(o.getClassification(), this.classification)) {
            return false;
        }
        if (!StringUtils.equals(o.getCritStatus(), this.critStatus)) {
            return false;
        }
        if (!StringUtils.equals(o.getComponentPartNumber(), this.componentPartNumber)) {
            return false;
        }
        if (!StringUtils.equals(o.getComponentPartDesc(), this.componentPartDesc)) {
            return false;
        }
        if (!StringUtils.equals(o.getReferenceLocation(), this.referenceLocation)) {
            return false;
        }
        if (!StringUtils.equals(o.getWhoModified(), this.whoModified)) {
            return false;
        }
        if (critDate != null) {
            if (o.getCritDate() == null) {
                return false;
            }
            if (this.critDate.compareTo(o.getCritDate()) != 0) {
                return false;
            }
        } else if (o.getCritDate() != null) {
            return false;
        }
        if (!StringUtils.equals(o.getBusinessUnit(), this.businessUnit)) {
            return false;
        }
        if (o.getAttachmentGrp() != this.attachmentGrp) {
            return false;
        }
        if (o.getAttachmentGrpTemplate() != this.attachmentGrpTemplate) {
            return false;
        }
        if (o.getAttachmentGrpViewable() != this.attachmentGrpViewable) {
            return false;
        }
        if (!StringUtils.equals(o.getPreloadQtyType(), this.preloadQtyType)) {
            return false;
        }
        if ( this.critGroupOrder != null ) {
            if (o.getCritCodeOrder() == null) {
                return false;
            }
            if ( !this.critGroupOrder.equals(o.getCritGroupOrder())) {
                return false;
            }
        } else if (o.getCritGroupOrder() != null) {
            return false;
        }
        if ( this.critSn != null ) {
            if (o.getCritSn() == null) {
                return false;
            }
            if ( !this.critGroupOrder.equals(o.getCritSn())) {
                return false;
            }
        } else if (o.getCritSn() != null) {
            return false;
        }
        
        return true;
    }
}
