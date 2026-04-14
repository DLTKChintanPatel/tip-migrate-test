// LINT_TAG C9360591CBB595822C169E847ADA6DA6892D0E62BCCFACFDF9F989F05A6C60B8
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.VersionInfoResponse;
import com.tiptech.tipqadatamodel.util.VersionInfo;

import java.net.InetAddress;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "VersionInfoService")
@Scope("singleton")
public class VersionInfoService {
    @Autowired
    VersionInfo versionInfo;

    private static volatile String cachedVersion = null;
    
    public VersionInfoResponse getVersionInfo(String warPath) throws Exception{
        VersionInfoResponse response = new VersionInfoResponse();
        Map<String, String> info = versionInfo.getVersionInfo(warPath);
        response.setManifestVersion(info.get("Manifest-Version"));
        response.setBuildDate(info.get("Build-Date"));
        response.setBuildNumber(info.get("Build-Number"));
        response.setArchiverVersion(info.get("Archiver-Version"));
        response.setBuiltBy(info.get("Built-By"));
        response.setTipQADBCompatibleVersion(info.get("TipQA-DB-Compatible-Version"));
        response.setCreatedBy(info.get("Created-By"));
        response.setBuildJDK(info.get("Build-Jdk"));
        response.setClientGitHash(info.get("ClientGitHash"));
        response.setCiBuildNumber(info.get("CIBuildNumber"));
        response.setCanonicalHostName(InetAddress.getLocalHost().getCanonicalHostName());
        response.setCostpointViewVersion(info.get("Costpoint-View-Version"));
        response.setOracleViewVersion(info.get("Oracle-View-Version"));
        return response;
    }

    /**
     * Returns the application version for use in User-Agent strings and other version identifiers.
     * Cached statically since version doesn't change during runtime.
     */
    public static String getApplicationVersion() {
        if (cachedVersion == null) {
            synchronized (VersionInfoService.class) {
                if (cachedVersion == null) {
                    try {
                        VersionInfo versionInfo = new VersionInfo();
                        Map<String, String> info = versionInfo.getVersionInfo("");
                        cachedVersion = info.get("Build-Number") != null ? info.get("Build-Number") : "1.0";
                    } catch (Exception e) {
                        cachedVersion = "1.0";
                    }
                }
            }
        }
        return cachedVersion;
    }
}
