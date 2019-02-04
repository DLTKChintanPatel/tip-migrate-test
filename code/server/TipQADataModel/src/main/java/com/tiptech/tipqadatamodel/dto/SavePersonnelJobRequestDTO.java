
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class SavePersonnelJobRequestDTO extends BaseRequestDTO{
    
    List<TmpersonnelJobDTO> tmpersonnelJobDTO;

    public List<TmpersonnelJobDTO> getTmpersonnelJobDTO() {
        return tmpersonnelJobDTO;
    }

    public void setTmpersonnelJobDTO(List<TmpersonnelJobDTO> tmpersonnelJobDTO) {
        this.tmpersonnelJobDTO = tmpersonnelJobDTO;
    }

}
