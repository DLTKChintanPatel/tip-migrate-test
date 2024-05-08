//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

public class VersionInfoResponse extends BaseDTO{
    
    private String manifestVersion;
    private String buildDate;
    private String buildNumber;
    private String archiverVersion;
    private String builtBy;
    private String tipQADBCompatibleVersion;
    private String createdBy;
    private String buildJDK;

    public String getManifestVersion() {
        return manifestVersion;
    }

    public void setManifestVersion(String manifestVersion) {
        this.manifestVersion = manifestVersion;
    }

    public String getBuildDate() {
        return buildDate;
    }

    public void setBuildDate(String buildDate) {
        this.buildDate = buildDate;
    }

    public String getBuildNumber() {
        return buildNumber;
    }

    public void setBuildNumber(String buildNumber) {
        this.buildNumber = buildNumber;
    }

    public String getArchiverVersion() {
        return archiverVersion;
    }

    public void setArchiverVersion(String archiverVersion) {
        this.archiverVersion = archiverVersion;
    }

    public String getBuiltBy() {
        return builtBy;
    }

    public void setBuiltBy(String builtBy) {
        this.builtBy = builtBy;
    }

    public String getTipQADBCompatibleVersion() {
        return tipQADBCompatibleVersion;
    }

    public void setTipQADBCompatibleVersion(String tipQADBCompatibleVersion) {
        this.tipQADBCompatibleVersion = tipQADBCompatibleVersion;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    public String getBuildJDK() {
        return buildJDK;
    }

    public void setBuildJDK(String buildJDK) {
        this.buildJDK = buildJDK;
    }
}
