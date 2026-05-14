// LINT_TAG 50BE6C8BB35A4ACF81B9052B484D369AF642EB99EBDB22FC076939F703D48244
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
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_GT_CAL_STD_USED")
public class StgGtCalStdUsed extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_GT_CAL_STD_USED_ID")
    private long stgGtCalStdUsedId;
    @Column(name = "STG_GT_CAL_RECORD_ID", nullable = false)
    private long stgGtCalRecordId;
    @Column(name = "TOOL_NUM", nullable = false, length = 32)
    private String toolNum;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
    private Date hostLastImportDate;

  public long getStgGtCalStdUsedId() {
    return stgGtCalStdUsedId;
  }

  public void setStgGtCalStdUsedId(long stgGtCalStdUsedId) {
    this.stgGtCalStdUsedId = stgGtCalStdUsedId;
  }

  public long getStgGtCalRecordId() {
    return stgGtCalRecordId;
  }

  public void setStgGtCalRecordId(long stgGtCalRecordId) {
    this.stgGtCalRecordId = stgGtCalRecordId;
  }

  public String getToolNum() {
    return toolNum;
  }

  public void setToolNum(String toolNum) {
    this.toolNum = toolNum;
  }

  public Date getHostLastImportDate() {
    return hostLastImportDate;
  }

  public void setHostLastImportDate(Date hostLastImportDate) {
    this.hostLastImportDate = hostLastImportDate;
  }

  @Override
  public String toString() {
    return "StgGtCalStdUsed{" +
            "stgGtCalStdUsedId=" + stgGtCalStdUsedId +
            ", stgGtCalRecordId=" + stgGtCalRecordId +
            ", toolNum='" + toolNum + '\'' +
            '}';
  }
}