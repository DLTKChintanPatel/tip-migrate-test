// LINT_TAG EF5BABCD55D55C371CDE8A77DC716FE1178B2F853A846CC158722C938DD9D939
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class PartCriticalityUpdateResponseDTO extends BaseDTO {
    private GPartCriticality partCriticality;

    public GPartCriticality getPartCriticality() {
        return partCriticality;
    }

    public void setPartCriticality(GPartCriticality partCriticality) {
        this.partCriticality = partCriticality;
    }
}
