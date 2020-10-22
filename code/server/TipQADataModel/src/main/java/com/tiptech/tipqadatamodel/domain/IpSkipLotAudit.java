// LINT_TAG AC24543E096A32D4DF268F51B3F6E9D091B0D010BE2A89F21889822542364793

package com.tiptech.tipqadatamodel.domain;

import java.util.Date;




public class IpSkipLotAudit extends DomainBase {
  private String partNumber;
  private String partRevision;
  private String operationCode;
  private String partGroup;
  private Long lotsSkipped;
  private Long currentSkipped;
  private Date lastSkipDate;
  private Long lastSkipSn;
  private Date lastInspection;
  private Long overrideDays;
  private Long qualLotsReq;
  private Long qualLotsCompl;
  private Long qualDays;
  private String rStatus;
  private String businessUnit;
  private long revision;
  private String whoModified;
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
