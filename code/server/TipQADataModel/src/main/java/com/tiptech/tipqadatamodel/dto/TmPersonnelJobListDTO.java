
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class TmPersonnelJobListDTO extends BaseRequestDTO{
    
    List<TmpersonnelJobDTO> tmpersonnelJobDTO;
    private long pisn;
    private boolean isDeleting;

    public List<TmpersonnelJobDTO> getTmpersonnelJobDTO() {
        return tmpersonnelJobDTO;
    }

    public void setTmpersonnelJobDTO(List<TmpersonnelJobDTO> tmpersonnelJobDTO) {
        this.tmpersonnelJobDTO = tmpersonnelJobDTO;
    }

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
    
    
}
