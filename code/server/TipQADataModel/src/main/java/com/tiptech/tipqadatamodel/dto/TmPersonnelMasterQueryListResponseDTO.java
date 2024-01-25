
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class TmPersonnelMasterQueryListResponseDTO extends BaseDTO{
    List<TmPersonnelDTO> tmPersonnelDTO;

    public List<TmPersonnelDTO> getTmPersonnelDTO() {
        return tmPersonnelDTO;
    }

    public void setTmPersonnelDTO(List<TmPersonnelDTO> tmPersonnelDTO) {
        this.tmPersonnelDTO = tmPersonnelDTO;
    }

}
