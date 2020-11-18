// LINT_TAG E090C414FB08AE348FD44D04652E455F655D066FD2C8DD1EFFBD8C7441F141A7

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;




public class IpSkipLotAudit extends DomainBase {
  private String partNumber;
  private String partRevision;
  private String operationCode;
  private String partGroup;
  private long lotsSkipped;
  private long currentSkipped;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
  private Date lastSkipDate;
  private Long lastSkipSn;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
  private Date lastInspection;
  private long overrideDays;
  private long qualLotsReq;
  private long qualLotsCompl;
  private long qualDays;
  private String rStatus;
  private String businessUnit;
  private long revision;
  private String whoModified;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
  private Date dateModified;
  private Long ipSkipLotPk;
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
