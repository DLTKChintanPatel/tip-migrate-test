// LINT_TAG 481FB90965AE762829EDEFE0C507BCB3B8C12525B8A75F9F4050186CA479CAEE
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;

public class StgGtCalResult extends StgBase {

    private long stgGtCalResultId;
    private long stgGtCalRecordId;
    private long critSn;
    private long critRev;
    private String passFail;
    private String beforeCal;
    private String afterCal;
    private String loginId;
    private String skillLevel;
    private String operationStatus;
    private String calResultMemoText;
    private Date revisionDate;
    private String critType;
    private Long critCodeOrder;
    private Long critGroupOrder;
    private long revision;
    private String isTextRevised;
    private String critCode;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date hostLastImportDate;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CAL_RESULT_MEMO_TEXT", columnDefinition = "CLOB", nullable = true)
    private Clob calResultMemoTextClob;

  public long getStgGtCalResultId() {
    return stgGtCalResultId;
  }

  public void setStgGtCalResultId(long stgGtCalResultId) {
    this.stgGtCalResultId = stgGtCalResultId;
  }

  public long getStgGtCalRecordId() {
    return stgGtCalRecordId;
  }

  public void setStgGtCalRecordId(long stgGtCalRecordId) {
    this.stgGtCalRecordId = stgGtCalRecordId;
  }

  public long getCritSn() {
    return critSn;
  }

  public void setCritSn(long critSn) {
    this.critSn = critSn;
  }

  public long getCritRev() {
    return critRev;
  }

  public void setCritRev(long critRev) {
    this.critRev = critRev;
  }

  public String getPassFail() {
    return passFail;
  }

  public void setPassFail(String passFail) {
    this.passFail = passFail;
  }

  public String getBeforeCal() {
    return beforeCal;
  }

  public void setBeforeCal(String beforeCal) {
    this.beforeCal = beforeCal;
  }

  public String getAfterCal() {
    return afterCal;
  }

  public void setAfterCal(String afterCal) {
    this.afterCal = afterCal;
  }

  public String getLoginId() {
    return loginId;
  }

  public void setLoginId(String loginId) {
    this.loginId = loginId;
  }

  public String getSkillLevel() {
    return skillLevel;
  }

  public void setSkillLevel(String skillLevel) {
    this.skillLevel = skillLevel;
  }

  public String getOperationStatus() {
    return operationStatus;
  }

  public void setOperationStatus(String operationStatus) {
    this.operationStatus = operationStatus;
  }

  public String getCalResultMemoText() {
    return calResultMemoText;
  }

  public void setCalResultMemoText(String calResultMemoText) throws SQLException {
    this.calResultMemoText = calResultMemoText;
    this.calResultMemoTextClob = stringToClob(calResultMemoText);
  }

  public Date getRevisionDate() {
    return revisionDate;
  }

  public void setRevisionDate(Date revisionDate) {
    this.revisionDate = revisionDate;
  }

  public String getCritType() {
    return critType;
  }

  public void setCritType(String critType) {
    this.critType = critType;
  }

  public Long getCritCodeOrder() {
    return critCodeOrder;
  }

  public void setCritCodeOrder(Long critCodeOrder) {
    this.critCodeOrder = critCodeOrder;
  }

  public Long getCritGroupOrder() {
    return critGroupOrder;
  }

  public void setCritGroupOrder(Long critGroupOrder) {
    this.critGroupOrder = critGroupOrder;
  }

  public long getRevision() {
    return revision;
  }

  public void setRevision(long revision) {
    this.revision = revision;
  }

  public String getIsTextRevised() {
    return isTextRevised;
  }

  public void setIsTextRevised(String isTextRevised) {
    this.isTextRevised = isTextRevised;
  }

  public String getCritCode() {
    return critCode;
  }

  public void setCritCode(String critCode) {
    this.critCode = critCode;
  }

  public Clob getCalResultMemoTextClob() {
    return calResultMemoTextClob;
  }

  public Date getHostLastImportDate() {
    return hostLastImportDate;
  }

  public void setHostLastImportDate(Date hostLastImportDate) {
    this.hostLastImportDate = hostLastImportDate;
  }

  public void setCalResultMemoTextClob(Clob calResultMemoTextClob) throws SQLException {
    this.calResultMemoTextClob = calResultMemoTextClob;
    this.calResultMemoText = clobToString(calResultMemoTextClob);
  }

  @Override
  public String toString() {
    return "StgGtCalResult{" +
            "stgGtCalResultId=" + stgGtCalResultId +
            ", stgGtCalRecordId=" + stgGtCalRecordId +
            ", critSn=" + critSn +
            ", critRev=" + critRev +
            ", passFail='" + passFail + '\'' +
            ", beforeCal='" + beforeCal + '\'' +
            ", afterCal='" + afterCal + '\'' +
            ", loginId='" + loginId + '\'' +
            ", skillLevel='" + skillLevel + '\'' +
            ", operationStatus='" + operationStatus + '\'' +
            ", calResultMemoText='" + calResultMemoText + '\'' +
            ", revisionDate=" + revisionDate +
            ", critType='" + critType + '\'' +
            ", critCodeOrder=" + critCodeOrder +
            ", critGroupOrder=" + critGroupOrder +
            ", revision=" + revision +
            ", isTextRevised='" + isTextRevised + '\'' +
            ", critCode='" + critCode + '\'' +
            ", calResultMemoTextClob=" + calResultMemoTextClob +
            '}';
  }
}
