// LINT_TAG E0D13744FFFC52E0F80703DE38C32F85452EDCB360D0CA7E0AC31C9E11B3CEA0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtRrDetailsResultsDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GageRRDetailsResponseDTO extends BaseDTO {

    private List<GtRrDetailsResultsDTO> details;

    public GageRRDetailsResponseDTO() {
    }

    public List<GtRrDetailsResultsDTO> getDetails() {
        return details;
    }

    public void setDetails(List<GtRrDetailsResultsDTO> details) {
        this.details = details;
    }

}
