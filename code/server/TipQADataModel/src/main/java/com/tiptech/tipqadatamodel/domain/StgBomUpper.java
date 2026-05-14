// LINT_TAG 312A49FE7563AF879693E4B89F8976A8F42EF19C059023081FE54682C185FE11

package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "STG_BOM_UPPER")
public class StgBomUpper extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "BOM_UPPER_ID")
    private long bomUpperId;
    @Column(name = "UL_PART_NUMBER", nullable = false, length = 50)
    private String ulPartNumber;
    @Column(name = "UL_PART_REV", length = 20)
    private String ulPartRev;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @Column(name = "UL_BOM_MTSN")
    private Long ulBomMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "ALTERNATE", length = 60)
    private String alternate;
    @Column(name = "BOM_CONFIG_ID", length = 20)
    private String bomConfigId;

    public long getBomUpperId() {
        return bomUpperId;
    }

    public void setBomUpperId(long bomUpperId) {
        this.bomUpperId = bomUpperId;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlPartRev() {
        return ulPartRev;
    }

    public void setUlPartRev(String ulPartRev) {
        this.ulPartRev = ulPartRev;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getUlBomMtsn() {
        return ulBomMtsn;
    }

    public void setUlBomMtsn(Long ulBomMtsn) {
        this.ulBomMtsn = ulBomMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public String getBomConfigId() {
        return bomConfigId;
    }

    public void setBomConfigId(String bomConfigId) {
        this.bomConfigId = bomConfigId;
    }

    @Override
    public String toString() {
        return "StgBomUpper{" + "bomUpperId=" + bomUpperId + ", ulPartNumber=" + ulPartNumber + ", ulPartRev=" + ulPartRev + ", businessUnit=" + businessUnit + ", workOrder=" + workOrder + ", ulBomMtsn=" + ulBomMtsn + ", attachmentGrp=" + attachmentGrp + ", alternate=" + alternate + ", bomConfigId=" + bomConfigId + '}';
    }
    
    
}