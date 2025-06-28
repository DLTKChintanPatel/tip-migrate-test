// LINT_TAG 4F3C01A6B02AA5854D2F12F3626CA1A46180D9CC02ACEBE8852CFDC1A7CCFB8E
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class TCMWOPatchRelationsRequestDTO extends BaseRequestDTO {
    
    List<TCMWOPatchRequestDTO> tcmWoPatchList;

    public List<TCMWOPatchRequestDTO> getTcmWoPatchList() {
        return tcmWoPatchList;
    }

    public void setTcmWoPatchList(List<TCMWOPatchRequestDTO> tcmWoPatchList) {
        this.tcmWoPatchList = tcmWoPatchList;
    }
}
