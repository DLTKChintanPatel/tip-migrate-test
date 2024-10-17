package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class DmWhereUsed extends DomainBase {
    private long dmWhereUsedPk;
    private long dmsn;
    private long attachmentGrp;
    private long atSn;
    private String moduleType;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String revisedBy;
    private String planNumber;
    private String planRevision;
    private String operationCode;
    private String linked;
    private String businessUnit;
    private String partAssetNum;
    private String critTaskSerial;
    private String paramTypeCode;
    private String attachBarName;
    private String seqSuppNum;
    private String originatingBusinessUnit;
    private String whereUsedModule;

    public long getDmWhereUsedPk() {
        return dmWhereUsedPk;
    }

    public void setDmWhereUsedPk(long dmWhereUsedPk) {
        this.dmWhereUsedPk = dmWhereUsedPk;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(String planNumber) {
        this.planNumber = planNumber;
    }

    public String getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(String planRevision) {
        this.planRevision = planRevision;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getLinked() {
        return linked;
    }

    public void setLinked(String linked) {
        this.linked = linked;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAttachBarName() {
        return attachBarName;
    }

    public void setAttachBarName(String attachBarName) {
        this.attachBarName = attachBarName;
    }

    public String getParamTypeCode() {
        return paramTypeCode;
    }

    public void setParamTypeCode(String paramTypeCode) {
        this.paramTypeCode = paramTypeCode;
    }

    public String getCritTaskSerial() {
        return critTaskSerial;
    }

    public void setCritTaskSerial(String critTaskSerial) {
        this.critTaskSerial = critTaskSerial;
    }

    public String getPartAssetNum() {
        return partAssetNum;
    }

    public void setPartAssetNum(String partAssetNum) {
        this.partAssetNum = partAssetNum;
    }

    public String getSeqSuppNum() {
        return seqSuppNum;
    }

    public void setSeqSuppNum(String seqSuppNum) {
        this.seqSuppNum = seqSuppNum;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public String getWhereUsedModule() {
        return whereUsedModule;
    }

    public void setWhereUsedModule(String whereUsedModule) {
        this.whereUsedModule = whereUsedModule;
    }
}
