
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class TmPersonnelMasterSaveUpdateDTO extends BaseRequestDTO{
    private List<TmPersonnelDTO> tmPersonnelDTO;
    private boolean isNew;

    public List<TmPersonnelDTO> getTmPersonnelDTO() {
        return tmPersonnelDTO;
    }

    public void setTmPersonnelDTO(List<TmPersonnelDTO> tmPersonnelDTO) {
        this.tmPersonnelDTO = tmPersonnelDTO;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
    
}
