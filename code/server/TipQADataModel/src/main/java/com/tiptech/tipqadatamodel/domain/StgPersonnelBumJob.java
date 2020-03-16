// LINT_TAG 557F4CD6676CDB769948A4AB97846A68CE2DC075F986AD3E7673BDE7E924B553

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
