// LINT_TAG B319E46292A299EEBC56EEB85A28A7A7628C96C97D31B08324E87AA9C0F4B110
package com.tiptech.tipqadatamodel.domain;

public class StgGtCalStdUsed extends StgBase {
    private long stgGtCalStdUsedPk;
    private long stgGtCalRecordId;
    private String toolNum;

  public long getStgGtCalStdUsedPk() {
    return stgGtCalStdUsedPk;
  }

  public void setStgGtCalStdUsedPk(long stgGtCalStdUsedPk) {
    this.stgGtCalStdUsedPk = stgGtCalStdUsedPk;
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
}
