// LINT_TAG 60DE5ACEBAE5E0D346643A1987EBDC60CC27E3D2B193AC0F695E25D88360104A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

//import com.tiptech.tipqadatamodel.util.TipUtils;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.commons.lang3.StringUtils;

import java.math.BigDecimal;
import java.sql.Clob;
import java.util.Date;
import java.util.Objects;

import static java.util.Objects.isNull;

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
    private Long instMtsn;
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
    private BigDecimal specMin;
    private BigDecimal target;
    private BigDecimal specMax;
    private String units2;
    private Long minDecimalPrecision;
    private String measurementType;
    private Long percentQty;
    private Long numberRowsPerPiece;
    private BigDecimal quantityCount;
    private BigDecimal quantity;
    private String periodType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateNextLoad;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateExpires;
    private String quantityType;
    private String toleranceType;
    private String firstarticle;
    private String machineCapable;
    private String machineDataRetrievalMethod;
    private String machineDataDeviceId;
    private String machineDataTestName;
    private String charDimensionProperties;
    private String gdtPrimary;
    private String gdtDescription;
    private BigDecimal negativeTolerance;
    private BigDecimal bilateralTolerance;
    private BigDecimal positiveTolerance;
    private String accountability;
    private String intCritType;
    private String faiComplete;
    private String blankCritDesc;
    private String originatingBusinessUnit;

    public InspectionPlanDTO() {
    }

    public InspectionPlanDTO(Object[] item) throws Exception {
        this.critCode = !isNull(item[0]) ? item[0].toString() : "";
        this.critDesc = !isNull(item[1]) ? item[1].toString() : null;
        this.critType = !isNull(item[2]) ? item[2].toString() : null;
        if(!isNull(item[3])) {
            this.critRev = ((BigDecimal)item[3]).longValue();
        }
        this.skillLevel = !isNull(item[4]) ? item[4].toString() : null;
        this.planCode = !isNull(item[5]) ? item[5].toString() : null;
        this.aql = (BigDecimal)item[6];
        if(!isNull(item[7])) {
            this.sampleSize = ((BigDecimal)item[7]);
        }
        this.measurementReq = !isNull(item[8]) ? item[8].toString() : null;

        this.manufacturer = !isNull(item[9]) ? item[9].toString() : null;

        if(!isNull(item[10])) {
            long mtsn = ((BigDecimal)item[10]).longValue();
            this.instMtsn = mtsn;
        }

        this.receiverNum = !isNull(item[11]) ? item[11].toString() : null;
        if(!isNull(item[12])) {
            this.critCodeOrder = ((BigDecimal)item[12]).longValue();
        }
        this.inspectionLevel = !isNull(item[13]) ? item[13].toString() : null;
        this.defectLocation = !isNull(item[14]) ? item[14].toString() : null;
        this.classification = !isNull(item[15]) ? item[15].toString() : null;
        this.critStatus = !isNull(item[16]) ? item[16].toString() : null;
        this.componentPartNumber = !isNull(item[17]) ? item[17].toString() : null;
        this.componentPartDesc = !isNull(item[18]) ? item[18].toString() : null;
        this.referenceLocation = !isNull(item[19]) ? item[19].toString() : null;
        this.whoModified = !isNull(item[20]) ? item[20].toString() : null;
        if(!isNull(item[21])) {
            this.critDate = (Date)item[21];
        }
        this.businessUnit = !isNull(item[22]) ? item[22].toString() : null;
        this.attachmentGrp = ((Number)item[23]).longValue();
        this.attachmentGrpTemplate = ((Number)item[24]).longValue();
        this.attachmentGrpViewable = ((Number)item[25]).longValue();
        this.preloadQtyType = !isNull(item[26]) ? item[26].toString() : null;
        if(!isNull(item[27])) {
            this.critSn = ((Number)item[27]).longValue();
        }
        if(!isNull(item[28])) {
            this.specMin = (BigDecimal)item[28];
        }
        if(!isNull(item[29])) {
            this.target = (BigDecimal)item[29];
        }
        if(!isNull(item[30])) {
            this.specMax = (BigDecimal)item[30];
        }
        this.units2 = (String)item[31];
        if(!isNull(item[32])) {
            this.minDecimalPrecision = ((Number)item[32]).longValue();
        }
        this.measurementType = !isNull(item[33]) ? item[33].toString() : null;
        if(!isNull(item[34])) {
            this.percentQty = ((Number)item[34]).longValue();
        }
        if(!isNull(item[35])) {
            this.numberRowsPerPiece = ((Number)item[35]).longValue();
        }
        if("S".equals(this.critType)) {
            if(!isNull(item[36])) {
                this.quantityCount = (BigDecimal)item[36];
            }
            if(!isNull(item[37])) {
                this.quantity = (BigDecimal)item[37];
            }
            this.periodType = !isNull(item[38]) ? item[38].toString() : null;
            if(!isNull(item[39])) {
                this.dateNextLoad = (Date)item[39];
            }
            if(!isNull(item[40])) {
                this.dateExpires = (Date)item[40];
            }
            this.quantityType = !isNull(item[41]) ? item[41].toString() : null;
            this.toleranceType = !isNull(item[42]) ? item[42].toString() : null;
            this.firstarticle = !isNull(item[43]) ? item[43].toString() : null;
            this.machineCapable = (String) item[44];
            this.machineDataRetrievalMethod = (String) item[45];
            this.machineDataDeviceId = (String) item[46];
            this.machineDataTestName = (String) item[47];
            this.accountability = !isNull(item[48]) ? item[48].toString() : null;
            if (item.length > 49) {
                if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    this.charDimensionProperties = (String) item[49];
                } else {
                    this.charDimensionProperties = StringHelper.clobToString((Clob) item[49]);
                }
                this.gdtPrimary = (String) item[50];
                this.gdtDescription = (String) item[51];
                if(!isNull(item[52])) {
                    this.negativeTolerance = (BigDecimal)item[52];
                }
                // Bug 2686480: SQL select order is NEGATIVE, BILATERAL, POSITIVE
                // (item[52],[53],[54]) - map each column to its matching field.
                if(!isNull(item[53])) {
                    this.bilateralTolerance = (BigDecimal)item[53];
                }
                if(!isNull(item[54])) {
                    this.positiveTolerance = (BigDecimal)item[54];
                }
            }
        } else {
            this.toleranceType = !isNull(item[36]) ? item[36].toString() : null;
            this.firstarticle = !isNull(item[37]) ? item[37].toString() : null;
            this.machineCapable = (String) item[38];
            this.machineDataRetrievalMethod = (String) item[39];
            this.machineDataDeviceId = (String) item[40];
            this.machineDataTestName = (String) item[41];
            this.accountability = !isNull(item[42]) ? item[42].toString() : null;
            if (item.length > 43) {
                this.gdtPrimary = (String) item[43];
                this.gdtDescription = (String) item[44];
                if(!isNull(item[45])) {
                    this.negativeTolerance = (BigDecimal)item[45];
                }
                // Bug 2686480: SQL select order is NEGATIVE, BILATERAL, POSITIVE
                // (item[45],[46],[47]) - map each column to its matching field.
                if(!isNull(item[46])) {
                    this.bilateralTolerance = (BigDecimal)item[46];
                }
                if(!isNull(item[47])) {
                    this.positiveTolerance = (BigDecimal)item[47];
                }
            }
        }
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

    public Long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(Long instMtsn) {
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

    public void setBusinessUnit(String businessUnit) {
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

    public BigDecimal getSpecMin() {
        return specMin;
    }

    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    public BigDecimal getTarget() {
        return target;
    }

    public void setTarget(BigDecimal target) {
        this.target = target;
    }

    public BigDecimal getSpecMax() {
        return specMax;
    }

    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    public String getUnits2() {
        return units2;
    }

    public void setUnits2(String units2) {
        this.units2 = units2;
    }

    public Long getMinDecimalPrecision() {
        return minDecimalPrecision;
    }

    public void setMinDecimalPrecision(Long minDecimalPrecision) {
        this.minDecimalPrecision = minDecimalPrecision;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public Long getPercentQty() {
        return percentQty;
    }

    public void setPercentQty(Long percentQty) {
        this.percentQty = percentQty;
    }

    public Long getNumberRowsPerPiece() {
        return numberRowsPerPiece;
    }

    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
        this.numberRowsPerPiece = numberRowsPerPiece;
    }

    public BigDecimal getQuantityCount() {
        return quantityCount;
    }

    public void setQuantityCount(BigDecimal quantityCount) {
        this.quantityCount = quantityCount;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getPeriodType() {
        return periodType;
    }

    public void setPeriodType(String periodType) {
        this.periodType = periodType;
    }

    public Date getDateNextLoad() {
        return dateNextLoad;
    }

    public void setDateNextLoad(Date dateNextLoad) {
        this.dateNextLoad = dateNextLoad;
    }

    public Date getDateExpires() {
        return dateExpires;
    }

    public void setDateExpires(Date dateExpires) {
        this.dateExpires = dateExpires;
    }

    public String getQuantityType() {
        return quantityType;
    }

    public void setQuantityType(String quantityType) {
        this.quantityType = quantityType;
    }

    public String getToleranceType() {
        return toleranceType;
    }

    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    public String getFirstarticle() {
        return firstarticle;
    }

    public void setFirstarticle(String firstarticle) {
        this.firstarticle = firstarticle;
    }

    public String getMachineCapable() {
        return machineCapable;
    }

    public void setMachineCapable(String machineCapable) {
        this.machineCapable = machineCapable;
    }

    public String getMachineDataRetrievalMethod() {
        return machineDataRetrievalMethod;
    }

    public void setMachineDataRetrievalMethod(String machineDataRetrievalMethod) {
        this.machineDataRetrievalMethod = machineDataRetrievalMethod;
    }

    public String getMachineDataDeviceId() {
        return machineDataDeviceId;
    }

    public void setMachineDataDeviceId(String machineDataDeviceId) {
        this.machineDataDeviceId = machineDataDeviceId;
    }

    public String getMachineDataTestName() {
        return machineDataTestName;
    }

    public void setMachineDataTestName(String machineDataTestName) {
        this.machineDataTestName = machineDataTestName;
    }

    public String getCharDimensionProperties() {
        return charDimensionProperties;
    }

    public void setCharDimensionProperties(String charDimensionProperties) {
        this.charDimensionProperties = charDimensionProperties;
    }

    public String getGdtPrimary() {
        return gdtPrimary;
    }

    public void setGdtPrimary(String gdtPrimary) {
        this.gdtPrimary = gdtPrimary;
    }

    public String getGdtDescription() {
        return gdtDescription;
    }

    public void setGdtDescription(String gdtDescription) {
        this.gdtDescription = gdtDescription;
    }

    public BigDecimal getNegativeTolerance() {
        return negativeTolerance;
    }

    public void setNegativeTolerance(BigDecimal negativeTolerance) {
        this.negativeTolerance = negativeTolerance;
    }

    public BigDecimal getBilateralTolerance() {
        return bilateralTolerance;
    }

    public void setBilateralTolerance(BigDecimal bilateralTolerance) {
        this.bilateralTolerance = bilateralTolerance;
    }

    public BigDecimal getPositiveTolerance() {
        return positiveTolerance;
    }

    public void setPositiveTolerance(BigDecimal positiveTolerance) {
        this.positiveTolerance = positiveTolerance;
    }

    public String getAccountability() {
        return accountability;
    }

    public void setAccountability(String accountability) {
        this.accountability = accountability;
    }

    public String getIntCritType() {
        return intCritType;
    }

    public void setIntCritType(String intCritType) {
        this.intCritType = intCritType;
    }

    public String getFaiComplete() {
        return faiComplete;
    }

    public void setFaiComplete(String faiComplete) {
        this.faiComplete = faiComplete;
    }

    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 59 * hash + Objects.hashCode(this.getCritCode());
        hash = 59 * hash + Objects.hashCode(this.getCritDesc());
        hash = 59 * hash + Objects.hashCode(this.getCritRev());
        hash = 59 * hash + Objects.hashCode(this.getSkillLevel());
        hash = 59 * hash + Objects.hashCode(this.getPlanCode());
        hash = 59 * hash + Objects.hashCode(this.getAql());
        hash = 59 * hash + Objects.hashCode(this.getSampleSize());
        hash = 59 * hash + Objects.hashCode(this.getMeasurementReq());
        hash = 59 * hash + Objects.hashCode(this.getManufacturer());
        hash = 59 * hash + (int)(this.getInstMtsn() ^ (this.getInstMtsn() >>> 32));
        hash = 59 * hash + Objects.hashCode(this.getReceiverNum());
        hash = 59 * hash + Objects.hashCode(this.getCritCodeOrder());
        hash = 59 * hash + Objects.hashCode(this.getInspectionLevel());
        hash = 59 * hash + Objects.hashCode(this.getDefectLocation());
        hash = 59 * hash + Objects.hashCode(this.getClassification());
        hash = 59 * hash + Objects.hashCode(this.getCritStatus());
        hash = 59 * hash + Objects.hashCode(this.getComponentPartNumber());
        hash = 59 * hash + Objects.hashCode(this.getComponentPartDesc());
        hash = 59 * hash + Objects.hashCode(this.getReferenceLocation());
        hash = 59 * hash + Objects.hashCode(this.getWhoModified());
        hash = 59 * hash + Objects.hashCode(this.getCritDate());
        hash = 59 * hash + Objects.hashCode(this.getBusinessUnit());
        hash = 59 * hash + (int)(this.getAttachmentGrp() ^ (this.getAttachmentGrp() >>> 32));
        hash = 59 * hash + (int)(this.getAttachmentGrpTemplate() ^ (this.getAttachmentGrpTemplate() >>> 32));
        hash = 59 * hash + (int)(this.getAttachmentGrpViewable() ^ (this.getAttachmentGrpViewable() >>> 32));
        hash = 59 * hash + Objects.hashCode(this.getPreloadQtyType());
        hash = 59 * hash + Objects.hashCode(this.getCritSn());
        hash = 59 * hash + Objects.hashCode(this.getCritGroupOrder());
        hash = 59 * hash + Objects.hashCode(this.getSpecMin());
        hash = 59 * hash + Objects.hashCode(this.getTarget());
        hash = 59 * hash + Objects.hashCode(this.getSpecMax());
        hash = 59 * hash + Objects.hashCode(this.getUnits2());
        hash = 59 * hash + Objects.hashCode(this.getToleranceType());
        hash = 59 * hash + (int)(this.getAttachmentGrpViewable() ^ (this.getMinDecimalPrecision() >>> 32));
        hash = 59 * hash + Objects.hashCode(this.getMeasurementType());
        hash = 59 * hash + (int)(this.getPercentQty() ^ (this.getPercentQty() >>> 32));
        hash = 59 * hash + (int)(this.getNumberRowsPerPiece() ^ (this.getNumberRowsPerPiece() >>> 32));
        return hash;
    }

    @Override
    public boolean equals(Object obj) {
        if(obj == null) {
            return false;
        }
        if(!"com.tiptech.tipqadatamodel.dto.InspectionPlanDTO".equals(obj.getClass().getName())) {
            return false;
        }
        InspectionPlanDTO o = (InspectionPlanDTO)obj;
        if(!StringUtils.equals(o.getCritCode(), this.critCode)) {
            return false;
        }
        if(!StringUtils.equals(o.getCritDesc(), this.critDesc)) {
            return false;
        }
        if(o.getCritRev() != this.getCritRev()) {
            return false;
        }
        if(!StringUtils.equals(o.getSkillLevel(), this.skillLevel)) {
            return false;
        }
        if(!StringUtils.equals(o.getPlanCode(), this.planCode)) {
            return false;
        }
        if(this.getAql() != null) {
            if(o.getAql() == null) {
                return false;
            }
            if(!this.aql.equals(o.getAql())) {
                return false;
            }
        } else if(o.getAql() != null) {
            return false;
        }
        if(this.getSampleSize() != null) {
            if(o.getSampleSize() == null) {
                return false;
            }
            if(!this.sampleSize.equals(o.getSampleSize())) {
                return false;
            }
        } else if(o.getSampleSize() != null) {
            return false;
        }
        if(!StringUtils.equals(o.getMeasurementReq(), this.measurementReq)) {
            return false;
        }
        if(!StringUtils.equals(o.getManufacturer(), this.manufacturer)) {
            return false;
        }
        if(o.getInstMtsn() != this.getInstMtsn()) {
            return false;
        }
        if(!StringUtils.equals(o.getReceiverNum(), this.receiverNum)) {
            return false;
        }
        if(this.getCritCodeOrder() != null) {
            if(o.getCritCodeOrder() == null) {
                return false;
            }
            if(!this.critCodeOrder.equals(o.getCritCodeOrder())) {
                return false;
            }
        } else if(o.getCritCodeOrder() != null) {
            return false;
        }
        if(!StringUtils.equals(o.getInspectionLevel(), this.inspectionLevel)) {
            return false;
        }
        if(!StringUtils.equals(o.getDefectLocation(), this.defectLocation)) {
            return false;
        }
        if(!StringUtils.equals(o.getClassification(), this.classification)) {
            return false;
        }
        if(!StringUtils.equals(o.getCritStatus(), this.critStatus)) {
            return false;
        }
        if(!StringUtils.equals(o.getComponentPartNumber(), this.componentPartNumber)) {
            return false;
        }
        if(!StringUtils.equals(o.getComponentPartDesc(), this.componentPartDesc)) {
            return false;
        }
        if(!StringUtils.equals(o.getReferenceLocation(), this.referenceLocation)) {
            return false;
        }
        if(!StringUtils.equals(o.getWhoModified(), this.whoModified)) {
            return false;
        }
        if(getCritDate() != null) {
            if(o.getCritDate() == null) {
                return false;
            }
            if(this.getCritDate().compareTo(o.getCritDate()) != 0) {
                return false;
            }
        } else if(o.getCritDate() != null) {
            return false;
        }
        if(!StringUtils.equals(o.getBusinessUnit(), this.businessUnit)) {
            return false;
        }
        if(o.getAttachmentGrp() != this.getAttachmentGrp()) {
            return false;
        }
        if(o.getAttachmentGrpTemplate() != this.getAttachmentGrpTemplate()) {
            return false;
        }
        if(o.getAttachmentGrpViewable() != this.getAttachmentGrpViewable()) {
            return false;
        }
        if(!StringUtils.equals(o.getPreloadQtyType(), this.preloadQtyType)) {
            return false;
        }
        if(toleranceType != null) {
            if(o.getToleranceType() != null) {
                return false;
            }
            if(!toleranceType.equals(o.getToleranceType())) {
                return false;
            }
        } else if(o.getToleranceType() != null) {
            return false;
        }
        if(this.getCritGroupOrder() != null) {
            if(o.getCritCodeOrder() == null) {
                return false;
            }
            if(!this.critGroupOrder.equals(o.getCritGroupOrder())) {
                return false;
            }
        } else if(o.getCritGroupOrder() != null) {
            return false;
        }
        if(this.getCritSn() != null) {
            if(o.getCritSn() == null) {
                return false;
            }
            if(!this.critGroupOrder.equals(o.getCritSn())) {
                return false;
            }
        } else if(o.getCritSn() != null) {
            return false;
        }
        if(!TipUtils.bigDecimalEqual(this.getSpecMin(), o.getSpecMin())) {
            return false;
        }
        if(!TipUtils.bigDecimalEqual(this.getTarget(), o.getTarget())) {
            return false;
        }
        if(!TipUtils.bigDecimalEqual(this.getSpecMax(), o.getSpecMax())) {
            return false;
        }
        if(!StringUtils.equals(o.getUnits2(), this.getUnits2())) {
            return false;
        }
        if(!TipUtils.longEqual(this.getMinDecimalPrecision(), o.getMinDecimalPrecision())) {
            return false;
        }
        if(!StringUtils.equals(o.getMeasurementType(), this.getMeasurementType())) {
            return false;
        }
        if(!TipUtils.longEqual(this.getPercentQty(), o.getPercentQty())) {
            return false;
        }
        if(!TipUtils.longEqual(this.getNumberRowsPerPiece(), o.getNumberRowsPerPiece())) {
            return false;
        }
        if(!StringUtils.equals(o.getFirstarticle(), this.getFirstarticle())) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return "InspectionPlanDTO{" + "critCode=" + critCode + ", critDesc=" + critDesc + ", critType=" + critType + ", critRev=" + critRev + ", skillLevel=" + skillLevel + ", planCode=" + planCode + ", aql=" + aql + ", sampleSize=" + sampleSize + ", measurementReq=" + measurementReq + ", manufacturer=" + manufacturer + ", instMtsn=" + instMtsn + ", receiverNum=" + receiverNum + ", critCodeOrder=" + critCodeOrder + ", inspectionLevel=" + inspectionLevel + ", defectLocation=" + defectLocation + ", classification=" + classification + ", critStatus=" + critStatus + ", componentPartNumber=" + componentPartNumber + ", componentPartDesc=" + componentPartDesc + ", referenceLocation=" + referenceLocation + ", whoModified=" + whoModified + ", critDate=" + critDate + ", businessUnit=" + businessUnit + ", attachmentGrp=" + attachmentGrp + ", attachmentGrpTemplate=" + attachmentGrpTemplate + ", attachmentGrpViewable=" + attachmentGrpViewable + ", preloadQtyType=" + preloadQtyType + ", critSn=" + critSn + ", critGroupOrder=" + critGroupOrder + ", specMin=" + specMin + ", target=" + target + ", specMax=" + specMax + ", units2=" + units2 + ", minDecimalPrecision=" + minDecimalPrecision + ", measurementType=" + measurementType + ", percentQty=" + percentQty + ", numberRowsPerPiece=" + numberRowsPerPiece + ", quantityCount=" + quantityCount + ", quantity=" + quantity + ", periodType=" + periodType + ", dateNextLoad=" + dateNextLoad + ", dateExpires=" + dateExpires + ", quantityType=" + quantityType + ", toleranceType=" + toleranceType + '}';
    }

}
