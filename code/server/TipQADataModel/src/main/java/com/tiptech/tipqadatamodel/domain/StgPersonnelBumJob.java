// LINT_TAG 408AB6D509AA9019A5A6B3B79667161996E03C8F7EF2DE725BD16198F8E8D1B3

package com.tiptech.tipqadatamodel.domain;

public class StgPersonnelBumJob extends StgMasterBase {
    private long personnelBumJobId;
    private String personnelId;
    private String jobCode;


    public long getPersonnelBumJobId() {
      return personnelBumJobId;
    }

    public void setPersonnelBumJobId(long personnelBumJobId) {
      this.personnelBumJobId = personnelBumJobId;
    }

    public String getPersonnelId() {
      return personnelId;
    }

    public void setPersonnelId(String personnelId) {
      this.personnelId = personnelId;
    }

    public String getJobCode() {
      return jobCode;
    }

    public void setJobCode(String jobCode) {
      this.jobCode = jobCode;
    }

}
