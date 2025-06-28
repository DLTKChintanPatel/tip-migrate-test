// LINT_TAG F088F6C0AE40A899F19B0A9C5541332203FB70291DDC957505A31684BBC957B3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmSetup;
import java.util.List;

/**
 *
 * @author rs
 */
public class TmParametersListResponseDTO extends BaseDTO{
    private List<TmSetup> setupList;

    public List<TmSetup> getSetupList() {
        return setupList;
    }

    public void setSetupList(List<TmSetup> setupList) {
        this.setupList = setupList;
    }
}
