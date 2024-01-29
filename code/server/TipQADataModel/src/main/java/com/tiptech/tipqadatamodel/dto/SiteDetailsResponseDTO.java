package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import java.util.List;

/**
 *
 * @author JC
 */
public class SiteDetailsResponseDTO {
    
    List<SiteDetailsResultDTO> siteDetailsResponseDTO;
    
    public List<SiteDetailsResultDTO> getSiteDetailsResponseDTO() {
        return siteDetailsResponseDTO;
    }

    public void setSiteDetailsResponseDTO(List<SiteDetailsResultDTO> siteDetailsResponseDTO) {
        this.siteDetailsResponseDTO = siteDetailsResponseDTO;
    }
    
}
