// LINT_TAG 860FFFE9CD37AE05D78C6750C1EDF94C01FE1F0191F498D68B8CD1B9F3BA4663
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
