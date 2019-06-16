// LINT_TAG 5A3136C9F8E2576211048B7148F01FEF362AAC597EE7DCC594BEC68E2E8A74AE

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class TmPersonnelMasterSaveUpdateDTO extends BaseRequestDTO{
    private TmPersonnelDTO tmPersonnelDTO;
    private boolean isNew;

    public TmPersonnelDTO getTmPersonnelDTO() {
        return tmPersonnelDTO;
    }

    public void setTmPersonnelDTO(TmPersonnelDTO tmPersonnelDTO) {
        this.tmPersonnelDTO = tmPersonnelDTO;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
    
}
