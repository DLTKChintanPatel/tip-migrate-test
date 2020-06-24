// LINT_TAG 5AD1B99A5EEFCAD922A5DE23C969969D3987929D013ED665C18CD87EEF6171FC
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class DashboardActionCountDTO {

    private String loginid;
    private String name;
    private String businessUnit;
    private int ncCount;
    private int ncTaskCount;
    private int caCount;
    private int caTaskCount;
    private int chCount;
    private int amCount;
    private int dmCount;
    private int ipCriteriaCount;
    private int ipCommCritCount;
    private int riCriteriaCount;
    private int riCommCritCount;
    private int manufacturingPlanCount;
    private int workOrderCount;
    private String approvalGroup;
    private String groupName;

    public DashboardActionCountDTO() {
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

    public int getNcCount() {
        return ncCount;
    }

    public void setNcCount(int ncCount) {
        this.ncCount = ncCount;
    }

    public int getNcTaskCount() {
        return ncTaskCount;
    }

    public void setNcTaskCount(int ncTaskCount) {
        this.ncTaskCount = ncTaskCount;
    }

    public int getCaCount() {
        return caCount;
    }

    public void setCaCount(int caCount) {
        this.caCount = caCount;
    }

    public int getCaTaskCount() {
        return caTaskCount;
    }

    public void setCaTaskCount(int caTaskCount) {
        this.caTaskCount = caTaskCount;
    }

    public int getChCount() {
        return chCount;
    }

    public void setChCount(int chCount) {
        this.chCount = chCount;
    }

    public int getAmCount() {
        return amCount;
    }

    public void setAmCount(int amCount) {
        this.amCount = amCount;
    }

    public int getDmCount() {
        return dmCount;
    }

    public void setDmCount(int dmCount) {
        this.dmCount = dmCount;
    }

    public int getIpCriteriaCount() {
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
    }

    public int getManufacturingPlanCount() {
        return manufacturingPlanCount;
    }

    public void setManufacturingPlanCount(int manufacturingPlanCount) {
        this.manufacturingPlanCount = manufacturingPlanCount;
    }

    public String getApprovalGroup() {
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
    }
}
