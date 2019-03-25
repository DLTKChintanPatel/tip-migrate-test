
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class NcSerialCreateListResponseDTO extends BaseDTO{
    List<NcSerialCreateDTO> ncSerialCreateList;

    public List<NcSerialCreateDTO> getNcSerialCreateList() {
        return ncSerialCreateList;
    }

    public void setNcSerialCreateList(List<NcSerialCreateDTO> ncSerialCreateList) {
        this.ncSerialCreateList = ncSerialCreateList;
    }
    
}
