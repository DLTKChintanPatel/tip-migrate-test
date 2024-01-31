package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcVoidDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class NcVoidDataResponseDTO extends BaseDTO {

    private List<NcVoidDTO> list;

    public NcVoidDataResponseDTO() {
    }

    public List<NcVoidDTO> getList() {
        return list;
    }

    public void setList(List<NcVoidDTO> list) {
        this.list = list;
    }

}
