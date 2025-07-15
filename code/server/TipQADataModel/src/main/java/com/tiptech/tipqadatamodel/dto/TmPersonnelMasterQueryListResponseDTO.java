
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class TmPersonnelMasterQueryListResponseDTO extends BaseDTO{
    List<TmPersonnelDTO> tmPersonnelDTO;
    private long totalCount;

    public List<TmPersonnelDTO> getTmPersonnelDTO() {
        return tmPersonnelDTO;
    }

    public void setTmPersonnelDTO(List<TmPersonnelDTO> tmPersonnelDTO) {
        this.tmPersonnelDTO = tmPersonnelDTO;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }
}
