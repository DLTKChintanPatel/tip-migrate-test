// LINT_TAG 3DEB926ACEF561EF803E664D7444FBBECA69352097D3999D48FB0C1A2F8924C
package com.tiptech.tipqadatamodel.domain;

import java.util.HashMap;
import java.util.Map;

public class ExportLicensePartsInfo {
    private static ExportLicensePartsInfo instance;
    private Map<String, ExportLicensePartInfo> exportLicensePartsInfo;
    
    private ExportLicensePartsInfo() {
        exportLicensePartsInfo = new HashMap<>();
    }
    
    public static ExportLicensePartsInfo getInstance() {
        if(instance == null) {
            instance = new ExportLicensePartsInfo();
        }
        return instance;
    }
    
    public Map<String, ExportLicensePartInfo> getExportLicensePartsInfo() {
        return exportLicensePartsInfo;
    }
    
    public void setExportLicensePartsInfo(Map<String, ExportLicensePartInfo> exportLicensePartsInfo) {
        this.exportLicensePartsInfo = exportLicensePartsInfo;
    }
}
