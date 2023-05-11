// LINT_TAG A0D1B488B50EE01771022E97128AF15B3024A78763E414AACA63DDED16F80B5A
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
    private String clientGitHash;
    private String ciBuildNumber;
    private String canonicalHostName;
    private String costpointViewVersion;

    private String oracleViewVersion;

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

    public String getClientGitHash() {
        return clientGitHash;
    }

    public void setClientGitHash(String clientGitHash) {
        this.clientGitHash = clientGitHash;
    }

    public String getCiBuildNumber() {
        return ciBuildNumber;
    }

    public void setCiBuildNumber(String ciBuildNumber) {
        this.ciBuildNumber = ciBuildNumber;
    }

    public String getCanonicalHostName() {
        return canonicalHostName;
    }

    public void setCanonicalHostName(String canonicalHostName) {
        this.canonicalHostName = canonicalHostName;
    }

    public String getCostpointViewVersion() {
        return costpointViewVersion;
    }

    public void setCostpointViewVersion(String costpointViewVersion) {
        this.costpointViewVersion = costpointViewVersion;
    }

    public String getOracleViewVersion() {
        return oracleViewVersion;
    }

    public void setOracleViewVersion(String oracleViewVersion) {
        this.oracleViewVersion = oracleViewVersion;
    }
}
