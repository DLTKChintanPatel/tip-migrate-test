// LINT_TAG 5FF7D0C4BFD0D530FCAED9FB57357E9A76357CA4945D473AF5546E4928D7C604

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
@Table(name = "IP_SKIP_LOT_AUDIT")
public class IpSkipLotAudit extends DomainBase {
  @Column(name = "PART_NUMBER", nullable = false, length = 50)
  private String partNumber;
  @Column(name = "PART_REVISION", length = 10)
  private String partRevision;
  @Column(name = "OPERATION_CODE", nullable = false, length = 15)
  private String operationCode;
  @Column(name = "PART_GROUP", length = 20)
  private String partGroup;
  @Column(name = "LOTS_SKIPPED")
  private long lotsSkipped;
  @Column(name = "CURRENT_SKIPPED")
  private long currentSkipped;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
  @Column(name = "LAST_SKIP_DATE", length = 7)
  private Date lastSkipDate;
  @Column(name = "LAST_SKIP_SN")
  private Long lastSkipSn;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
  @Column(name = "LAST_INSPECTION", length = 7)
  private Date lastInspection;
  @Column(name = "OVERRIDE_DAYS")
  private long overrideDays;
  @Column(name = "QUAL_LOTS_REQ")
  private long qualLotsReq;
  @Column(name = "QUAL_LOTS_COMPL")
  private long qualLotsCompl;
  @Column(name = "QUAL_DAYS")
  private long qualDays;
  @Column(name = "R_STATUS", nullable = false, length = 1)
  private String rStatus;
  @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
  private String businessUnit;
  @Column(name = "REVISION", nullable = false)
  private long revision;
  @Column(name = "WHO_MODIFIED", length = 8)
  private String whoModified;
  @JsonSerialize(using= UTCDateSerializer.class)
  @JsonDeserialize(using= UTCDateDeserializer.class)
  @Column(name = "DATE_MODIFIED", length = 7)
  private Date dateModified;
  @Column(name = "IP_SKIP_LOT_PK")
  private Long ipSkipLotPk;
  @Id
  @GeneratedValue(strategy = GenerationType.AUTO)
  @Column(name = "IP_SKIP_LOT_AUDIT_PK")
  private long ipSkipLotAuditPk;

  public String getPartNumber() {
    return partNumber;
  }

  public void setPartNumber(String partNumber) {
    this.partNumber = partNumber;
  }

  public String getPartRevision() {
    return partRevision;
  }

  public void setPartRevision(String partRevision) {
    this.partRevision = partRevision;
  }

  public String getOperationCode() {
    return operationCode;
  }

  public void setOperationCode(String operationCode) {
    this.operationCode = operationCode;
  }

  public String getPartGroup() {
    return partGroup;
  }

  public void setPartGroup(String partGroup) {
    this.partGroup = partGroup;
  }

  public long getLotsSkipped() {
    return lotsSkipped;
  }

  public void setLotsSkipped(long lotsSkipped) {
    this.lotsSkipped = lotsSkipped;
  }

  public long getCurrentSkipped() {
    return currentSkipped;
  }

  public void setCurrentSkipped(long currentSkipped) {
    this.currentSkipped = currentSkipped;
  }

  public Date getLastSkipDate() {
    return lastSkipDate;
  }

  public void setLastSkipDate(Date lastSkipDate) {
    this.lastSkipDate = lastSkipDate;
  }

  public Long getLastSkipSn() {
    return lastSkipSn;
  }

  public void setLastSkipSn(Long lastSkipSn) {
    this.lastSkipSn = lastSkipSn;
  }

  public Date getLastInspection() {
    return lastInspection;
  }

  public void setLastInspection(Date lastInspection) {
    this.lastInspection = lastInspection;
  }

  public long getOverrideDays() {
    return overrideDays;
  }

  public void setOverrideDays(long overrideDays) {
    this.overrideDays = overrideDays;
  }

  public long getQualLotsReq() {
    return qualLotsReq;
  }

  public void setQualLotsReq(long qualLotsReq) {
    this.qualLotsReq = qualLotsReq;
  }

  public long getQualLotsCompl() {
    return qualLotsCompl;
  }

  public void setQualLotsCompl(long qualLotsCompl) {
    this.qualLotsCompl = qualLotsCompl;
  }

  public long getQualDays() {
    return qualDays;
  }

  public void setQualDays(long qualDays) {
    this.qualDays = qualDays;
  }

  public String getrStatus() {
    return rStatus;
  }

  public void setrStatus(String rStatus) {
    this.rStatus = rStatus;
  }

  public String getBusinessUnit() {
    return businessUnit;
  }

  public void setBusinessUnit(String businessUnit) {
    this.businessUnit = businessUnit;
  }

  public long getRevision() {
    return revision;
  }

  public void setRevision(long revision) {
    this.revision = revision;
  }

  public String getWhoModified() {
    return whoModified;
  }

  public void setWhoModified(String whoModified) {
    this.whoModified = whoModified;
  }

  public Date getDateModified() {
    return dateModified;
  }

  public void setDateModified(Date dateModified) {
    this.dateModified = dateModified;
  }

  public Long getIpSkipLotPk() {
    return ipSkipLotPk;
  }

  public void setIpSkipLotPk(Long ipSkipLotPk) {
    this.ipSkipLotPk = ipSkipLotPk;
  }

  public long getIpSkipLotAuditPk() {
    return ipSkipLotAuditPk;
  }

  public void setIpSkipLotAuditPk(long ipSkipLotAuditPk) {
    this.ipSkipLotAuditPk = ipSkipLotAuditPk;
  }
}