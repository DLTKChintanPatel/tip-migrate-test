package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "DM_WHERE_USED")
public class DmWhereUsed extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "DM_WHERE_USED_PK")
    private long dmWhereUsedPk;
    @Column(name = "DMSN", nullable = false)
    private long dmsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "AT_SN", nullable = false)
    private long atSn;
    @Column(name = "MODULE_CODE", nullable = false, length = 10)
    private String moduleType;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @Column(name = "PLAN_NUMBER", length = 50)
    private String planNumber;
    @Column(name = "PLAN_REVISION", length = 20)
    private String planRevision;
    @Column(name = "OPERATION_CODE", length = 40)
    private String operationCode;
    @Column(name = "LINKED", nullable = false, length = 1)
    private String linked;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "PART_ASSET_NUM", length = 50)
    private String partAssetNum;
    @Column(name = "CRIT_TASK_SERIAL", length = 40)
    private String critTaskSerial;
    @Column(name = "PARAM_TYPE_CODE", length = 30)
    private String paramTypeCode;
    @Column(name = "ATTACH_BAR_NAME", length = 60)
    private String attachBarName;
    @Column(name = "SEQ_SUPP_NUM", length = 50)
    private String seqSuppNum;
    @Column(name = "ORIGINATING_BUSINESS_UNIT", length = 3)
    private String originatingBusinessUnit;
    @Column(name = "WHERE_USED_MODULE", length = 10)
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