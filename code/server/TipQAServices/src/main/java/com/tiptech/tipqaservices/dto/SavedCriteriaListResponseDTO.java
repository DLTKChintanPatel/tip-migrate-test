/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SavedCriteriaListResponseDTO {
    
    private List<CriteriaDetailsResponseDTO> criteriaDetailsResponseListDTO;
    private List<PassFailCodesDTO> passFailCodesListDTO;
    private List<GOperationStatus> gOperationStatusList;

    public List<CriteriaDetailsResponseDTO> getCriteriaDetailsResponseListDTO() {
        return criteriaDetailsResponseListDTO;
    }

    public void setCriteriaDetailsResponseListDTO(List<CriteriaDetailsResponseDTO> criteriaDetailsResponseListDTO) {
        this.criteriaDetailsResponseListDTO = criteriaDetailsResponseListDTO;
    }

    public List<PassFailCodesDTO> getPassFailCodesListDTO() {
        return passFailCodesListDTO;
    }

    public void setPassFailCodesListDTO(List<PassFailCodesDTO> passFailCodesListDTO) {
        this.passFailCodesListDTO = passFailCodesListDTO;
    }

    public List<GOperationStatus> getgOperationStatusList() {
        return gOperationStatusList;
    }

    public void setgOperationStatusList(List<GOperationStatus> gOperationStatusList) {
        this.gOperationStatusList = gOperationStatusList;
    }
}
