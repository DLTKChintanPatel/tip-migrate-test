// LINT_TAG 1C7F7F1C5F77BEF46BFD6285C3E8796865FECCF5D3637ECE0937F9D97D34408A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChPersonListResponseDTO;

import java.util.List;

public class ChPersonListResp extends BaseDTO {
    private List<ChPersonListResponseDTO> chPersonList;

    public List<ChPersonListResponseDTO> getChPersonList() {
        return chPersonList;
    }

    public void setChPersonList(List<ChPersonListResponseDTO> chPersonList) {
        this.chPersonList = chPersonList;
    }
}
