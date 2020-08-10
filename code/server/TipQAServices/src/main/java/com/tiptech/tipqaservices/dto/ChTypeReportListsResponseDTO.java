// LINT_TAG BFD06D7FBC5F8CAD0EDEA989D11174609F6EADE23A46CC1AF708F0B7C973AE30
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
