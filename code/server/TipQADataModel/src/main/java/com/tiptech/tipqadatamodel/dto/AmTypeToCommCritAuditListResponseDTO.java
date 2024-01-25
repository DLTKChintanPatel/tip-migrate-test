// LINT_TAG E4307609B8685F812C28F9F183D522C42F7094F9E6177DFD0413140CBC7AD6A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmType;
import java.util.List;

/**
 *
 * @author rs
 */
public class AmTypeToCommCritAuditListResponseDTO extends BaseDTO{
    private List<AmType> amTypes;

    public List<AmType> getAmTypes() {
        return amTypes;
    }

    public void setAmTypes(List<AmType> amTypes) {
        this.amTypes = amTypes;
    }
}
