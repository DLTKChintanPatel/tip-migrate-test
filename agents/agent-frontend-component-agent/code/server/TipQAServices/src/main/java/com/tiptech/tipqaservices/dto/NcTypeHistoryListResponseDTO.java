// LINT_TAG FD7BD57A57C3D42810794093BFC0CB694F6BDAE0288BC80ED5EDE664BD9D366C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcTypeHistoryListResponseDTO extends BaseDTO{
    private List<NcTypeHist> ncTypeHistList;

    public List<NcTypeHist> getNcTypeHistList() {
        return ncTypeHistList;
    }

    public void setNcTypeHistList(List<NcTypeHist> ncTypeHistList) {
        this.ncTypeHistList = ncTypeHistList;
    }
    
}
