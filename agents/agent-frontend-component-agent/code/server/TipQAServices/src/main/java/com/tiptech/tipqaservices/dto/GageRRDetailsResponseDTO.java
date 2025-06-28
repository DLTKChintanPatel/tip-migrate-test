// LINT_TAG 972B5D5E9296122C9D6D30302D435CF5794ABDD339F6F3CB873C8DC45653AD7A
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
