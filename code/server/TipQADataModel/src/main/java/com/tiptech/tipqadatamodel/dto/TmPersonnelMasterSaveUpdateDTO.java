// LINT_TAG ADC2701D26A92B08EABF5C12D0CB64589C4EC2533257F968D38ACBA5648BB2FC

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
