// LINT_TAG 50BE6C8BB35A4ACF81B9052B484D369AF642EB99EBDB22FC076939F703D48244
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class StgGtCalStdUsed extends StgBase {
    private long stgGtCalStdUsedId;
    private long stgGtCalRecordId;
    private String toolNum;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
