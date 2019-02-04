// LINT_TAG 3C40B567FB8FD13ED0A4E237D50C92E072B1244D086E6CA21279375DE2C6F25D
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
    private int ipCritCount;
    private int riCritCount;

    public DashboardActionCountDTO() {
    }

    public String getLoginid() {
        return loginid;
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

    public int getIpCritCount() {
        return ipCritCount;
    }

    public void setIpCritCount(int ipCritCount) {
        this.ipCritCount = ipCritCount;
    }

    public int getRiCritCount() {
        return riCritCount;
    }

    public void setRiCritCount(int riCritCount) {
        this.riCritCount = riCritCount;
    }

}
