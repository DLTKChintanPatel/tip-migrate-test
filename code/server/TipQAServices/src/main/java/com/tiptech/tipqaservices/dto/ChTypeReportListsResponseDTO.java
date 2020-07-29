// LINT_TAG 94E960C0C0DBED4383A93864D3D0E6213DEF987D86F64B09C5B9D72D3C29A855
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.Pair;

import java.util.List;

public class ChTypeReportListsResponseDTO extends BaseDTO {

    private List<Pair<String,List<String>>> keylist;
    private List<Pair<String,String>> typelist;
    private List<String> alllist;

    public ChTypeReportListsResponseDTO() {
    }

    public List<Pair<String, List<String>>> getKeylist() {
        return keylist;
    }

    public void setKeylist(List<Pair<String, List<String>>> keylist) {
        this.keylist = keylist;
    }

    public List<Pair<String, String>> getTypelist() {
        return typelist;
    }

    public void setTypelist(List<Pair<String, String>> typelist) {
        this.typelist = typelist;
    }

    public List<String> getAlllist() {
        return alllist;
    }

    public void setAlllist(List<String> alllist) {
        this.alllist = alllist;
    }
}
