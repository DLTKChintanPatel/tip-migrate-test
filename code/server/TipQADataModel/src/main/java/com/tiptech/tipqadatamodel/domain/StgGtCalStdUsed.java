// LINT_TAG 50BE6C8BB35A4ACF81B9052B484D369AF642EB99EBDB22FC076939F703D48244
package com.tiptech.tipqadatamodel.domain;

public class StgGtCalStdUsed extends StgBase {
    private long stgGtCalStdUsedId;
    private long stgGtCalRecordId;
    private String toolNum;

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

  @Override
  public String toString() {
    return "StgGtCalStdUsed{" +
            "stgGtCalStdUsedId=" + stgGtCalStdUsedId +
            ", stgGtCalRecordId=" + stgGtCalRecordId +
            ", toolNum='" + toolNum + '\'' +
            '}';
  }
}
