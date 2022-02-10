// LINT_TAG 1A891FD93D4DD74652F6ED70EC9B33E4DC50846D897EEC8E83C14B10558EA431
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.Map;
import java.util.Set;

public class FailureModeEffectsRequestDTO extends BaseRequestDTO {

    private long fmesn;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
