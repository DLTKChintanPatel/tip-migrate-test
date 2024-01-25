// LINT_TAG 3D7380BF23E24823A3D5A521AD83490CE736B2CE1075A577856D878657CDEFFC

package com.tiptech.tipqadatamodel.domain;

public class StgPersonnelBumJob extends StgBase {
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

    @Override
    public String toString() {
        return "StgPersonnelBumJob{" +
                "personnelBumJobId=" + personnelBumJobId +
                ", personnelId='" + personnelId + '\'' +
                ", jobCode='" + jobCode + '\'' +
                '}';
    }
}
