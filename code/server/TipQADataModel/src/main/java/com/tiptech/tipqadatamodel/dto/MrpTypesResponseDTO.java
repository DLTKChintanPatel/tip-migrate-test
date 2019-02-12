// LINT_TAG 53CEA637924B5B0210A97A4F41F82F48E5CEFB576303451A4B30BBDA9F9B33A5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class MrpTypesResponseDTO extends BaseDTO {

    private List<String> mrpTypes;

    public List<String> getMrpTypes() {
        return mrpTypes;
    }

    public void setMrpTypes(List<String> mrpTypes) {
        this.mrpTypes = mrpTypes;
    }

}
