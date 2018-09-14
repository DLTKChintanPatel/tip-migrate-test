// LINT_TAG 433D8BD9CF7C8B141A07C8463AC834CF2FB49FFB07C94ABC0B2DD40F184FDE07
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDesignAuthority;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class DesignAuthorityListResponseDTO extends BaseDTO{
    private List<GDesignAuthority> designAuthorityList;

    public List<GDesignAuthority> getDesignAuthorityList() {
        return designAuthorityList;
    }

    public void setDesignAuthorityList(List<GDesignAuthority> designAuthorityList) {
        this.designAuthorityList = designAuthorityList;
    }
}
