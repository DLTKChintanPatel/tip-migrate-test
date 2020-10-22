// LINT_TAG 1A528DB19E483D68797868C74B5BEB5D1679BE9F75D5243DCBE72D3148509229

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class IpSkipLot extends DomainBase {
  private String partNumber;
  private String partRevision;
  private String operationCode;
  private String partGroup;
  private Long lotsSkipped;
  private Long currentSkipped;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
  private Date lastSkipDate;
  private Long lastSkipSn;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
  private Date lastInspection;
  private Long overrideDays;
  private Long qualLotsReq;
  private Long qualLotsCompl;
  private Long qualDays;
  private String rStatus;
  private String businessUnit;
  private long revision;
  private String whoModified;
  @JsonSerialize(using= JsonDateDetailedSerializer.class)
  @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
  private Date dateModified;
  private long ipSkipLotPk;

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

  public Long getLotsSkipped() {
    return lotsSkipped;
  }

  public void setLotsSkipped(Long lotsSkipped) {
    this.lotsSkipped = lotsSkipped;
  }

  public Long getCurrentSkipped() {
    return currentSkipped;
  }

  public void setCurrentSkipped(Long currentSkipped) {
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

  public Long getOverrideDays() {
    return overrideDays;
  }

  public void setOverrideDays(Long overrideDays) {
    this.overrideDays = overrideDays;
  }

  public Long getQualLotsReq() {
    return qualLotsReq;
  }

  public void setQualLotsReq(Long qualLotsReq) {
    this.qualLotsReq = qualLotsReq;
  }

  public Long getQualLotsCompl() {
    return qualLotsCompl;
  }

  public void setQualLotsCompl(Long qualLotsCompl) {
    this.qualLotsCompl = qualLotsCompl;
  }

  public Long getQualDays() {
    return qualDays;
  }

  public void setQualDays(Long qualDays) {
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

  public long getIpSkipLotPk() {
    return ipSkipLotPk;
  }

  public void setIpSkipLotPk(long ipSkipLotPk) {
    this.ipSkipLotPk = ipSkipLotPk;
  }
}
