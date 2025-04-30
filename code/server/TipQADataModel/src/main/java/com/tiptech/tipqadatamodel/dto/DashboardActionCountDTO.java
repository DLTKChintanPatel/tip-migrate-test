// LINT_TAG 9168FA83B20FC28138341465B23D9953927ACB8B5611FDA5FC8374F9269BC852
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author Paul
 */
public class DashboardActionCountDTO {

    private String loginid;
    private String name;
    private String businessUnit;
    private int ncApprCount;
    private int ncAssignedCount;
    private int ncTaskCount;
    private int caAssignedCount;
    private int caApprCount;
    private int caTaskCount;
    private int chAssignedCount;
    private int chApprCount;
    private int amCount;
    private int dmAssignedCount;
    private int dmApprCount;
    private int dmTaskCount;
    private int apqAssignedCount;
    private int apqApprCount;
    private int apqTaskCount;
    private int rskAssignedCount;
    private int rskApprCount;
    private int rskTaskCount;
    private int fmeAssignedCount;
    private int fmeApprCount;
    private int fmeTaskCount;
    private int cmAssignedCount;
    private int cmApprCount;
    private int cmTaskCount;
    /*private int ipCriteriaCount;
    private int ipCommCritCount;
    private int riCriteriaCount;
    private int riCommCritCount;*/
    private int manufacturingPlanCount;
    private int workOrderCount;
    /*private String approvalGroup;
    private String groupName;*/
    private int sfeActionItemCount;


    public DashboardActionCountDTO() {
        super();
    }

    public String getLoginid() {
        return loginid;
    }

    public void setWorkOrderCount(int workOrderCount) {
        this.workOrderCount = workOrderCount;
    }

    public int getWorkOrderCount() {
        return workOrderCount;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public int getNcApprCount() {
        return ncApprCount;
    }

    public void setNcApprCount(int ncApprCount) {
        this.ncApprCount = ncApprCount;
    }

    public int getNcAssignedCount() {
        return ncAssignedCount;
    }

    public void setNcAssignedCount(int ncAssignedCount) {
        this.ncAssignedCount = ncAssignedCount;
    }

    public int getNcTaskCount() {
        return ncTaskCount;
    }

    public void setNcTaskCount(int ncTaskCount) {
        this.ncTaskCount = ncTaskCount;
    }

    public int getCaAssignedCount() {
        return caAssignedCount;
    }

    public void setCaAssignedCount(int caAssignedCount) {
        this.caAssignedCount = caAssignedCount;
    }

    public int getCaApprCount() {
        return caApprCount;
    }

    public void setCaApprCount(int caApprCount) {
        this.caApprCount = caApprCount;
    }

    public int getCaTaskCount() {
        return caTaskCount;
    }

    public void setCaTaskCount(int caTaskCount) {
        this.caTaskCount = caTaskCount;
    }

    public int getChAssignedCount() {
        return chAssignedCount;
    }

    public void setChAssignedCount(int chAssignedCount) {
        this.chAssignedCount = chAssignedCount;
    }

    public int getChApprCount() {
        return chApprCount;
    }

    public void setChApprCount(int chApprCount) {
        this.chApprCount = chApprCount;
    }

    public int getAmCount() {
        return amCount;
    }

    public void setAmCount(int amCount) {
        this.amCount = amCount;
    }

    public int getDmAssignedCount() {
        return dmAssignedCount;
    }

    public void setDmAssignedCount(int dmAssignedCount) {
        this.dmAssignedCount = dmAssignedCount;
    }

    public int getDmApprCount() {
        return dmApprCount;
    }

    public void setDmApprCount(int dmApprCount) {
        this.dmApprCount = dmApprCount;
    }

    public int getRskAssignedCount() {
        return rskAssignedCount;
    }

    public void setRskAssignedCount(int rskAssignedCount) {
        this.rskAssignedCount = rskAssignedCount;
    }

    public int getRskApprCount() {
        return rskApprCount;
    }

    public void setRskApprCount(int rskApprCount) {
        this.rskApprCount = rskApprCount;
    }

    public int getRskTaskCount() {
        return rskTaskCount;
    }

    public void setRskTaskCount(int rskTaskCount) {
        this.rskTaskCount = rskTaskCount;
    }

    /*public int getIpCriteriaCount() {
        return ipCriteriaCount;
    }

    public void setIpCriteriaCount(int ipCriteriaCount) {
        this.ipCriteriaCount = ipCriteriaCount;
    }

    public int getIpCommCritCount() {
        return ipCommCritCount;
    }

    public void setIpCommCritCount(int ipCommCritCount) {
        this.ipCommCritCount = ipCommCritCount;
    }

    public int getRiCriteriaCount() {
        return riCriteriaCount;
    }

    public void setRiCriteriaCount(int riCriteriaCount) {
        this.riCriteriaCount = riCriteriaCount;
    }

    public int getRiCommCritCount() {
        return riCommCritCount;
    }

    public void setRiCommCritCount(int riCommCritCount) {
        this.riCommCritCount = riCommCritCount;
    }*/

    public int getManufacturingPlanCount() {
        return manufacturingPlanCount;
    }

    public void setManufacturingPlanCount(int manufacturingPlanCount) {
        this.manufacturingPlanCount = manufacturingPlanCount;
    }

    /*public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }*/

    public int getApqAssignedCount() {
        return apqAssignedCount;
    }

    public void setApqAssignedCount(int apqAssignedCount) {
        this.apqAssignedCount = apqAssignedCount;
    }

    public int getApqApprCount() {
        return apqApprCount;
    }

    public void setApqApprCount(int apqApprCount) {
        this.apqApprCount = apqApprCount;
    }

    public int getApqTaskCount() {
        return apqTaskCount;
    }

    public void setApqTaskCount(int apqTaskCount) {
        this.apqTaskCount = apqTaskCount;
    }

    public int getDmTaskCount() {
        return dmTaskCount;
    }

    public void setDmTaskCount(int dmTaskCount) {
        this.dmTaskCount = dmTaskCount;
    }

    public int getFmeAssignedCount() {
        return fmeAssignedCount;
    }

    public void setFmeAssignedCount(int fmeAssignedCount) {
        this.fmeAssignedCount = fmeAssignedCount;
    }

    public int getFmeApprCount() {
        return fmeApprCount;
    }

    public void setFmeApprCount(int fmeApprCount) {
        this.fmeApprCount = fmeApprCount;
    }

    public int getFmeTaskCount() {
        return fmeTaskCount;
    }

    public void setFmeTaskCount(int fmeTaskCount) {
        this.fmeTaskCount = fmeTaskCount;
    }

    public int getCmAssignedCount() {
        return cmAssignedCount;
    }

    public void setCmAssignedCount(int cmAssignedCount) {
        this.cmAssignedCount = cmAssignedCount;
    }

    public int getCmApprCount() {
        return cmApprCount;
    }

    public void setCmApprCount(int cmApprCount) {
        this.cmApprCount = cmApprCount;
    }

    public int getCmTaskCount() {
        return cmTaskCount;
    }

    public void setCmTaskCount(int cmTaskCount) {
        this.cmTaskCount = cmTaskCount;
    }

    public int getSfeActionItemCount() {
        return sfeActionItemCount;
    }

    public void setSfeActionItemCount(int sfeActionItemCount) {
        this.sfeActionItemCount = sfeActionItemCount;
    }

    @JsonIgnore
    public boolean hasAnyNonZeroCount() {
        return ncApprCount + ncAssignedCount + ncTaskCount +
                caAssignedCount + caApprCount + caTaskCount +
                chAssignedCount + chApprCount +
                amCount +
                dmAssignedCount + dmApprCount + dmTaskCount +
                apqAssignedCount + apqApprCount + apqTaskCount +
                rskAssignedCount + rskApprCount + rskTaskCount +
                fmeAssignedCount + fmeApprCount + fmeTaskCount +
                cmAssignedCount + cmApprCount + cmTaskCount +
                manufacturingPlanCount + workOrderCount +
                sfeActionItemCount > 0 ? true : false;
    }
}
