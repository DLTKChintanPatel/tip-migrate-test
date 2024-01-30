
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class TmClassListResponseDTO extends BaseDTO{
    
    private List<TmClassScheduleDTO> tmClassScheduleDTO;

    public List<TmClassScheduleDTO> getTmClassScheduleDTO() {
        return tmClassScheduleDTO;
    }

    public void setTmClassScheduleDTO(List<TmClassScheduleDTO> tmClassScheduleDTO) {
        this.tmClassScheduleDTO = tmClassScheduleDTO;
    }
    
}
