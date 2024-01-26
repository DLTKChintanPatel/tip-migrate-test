// LINT_TAG CA73359B35FEA479157BEBA21D0E1A9BDDA3B495D315403D3630190B7F97757F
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
