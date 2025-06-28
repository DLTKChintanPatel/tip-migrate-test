
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import java.util.List;

/**
 *
 * @author Anand
 */
public class NcSerialCreateListResponseDTO extends BaseDTO{
    private List<NcSerialCreateDTO> ncSerialCreateList;
    private List<NcSerialMaster> ncSerialMasterList;

    public List<NcSerialCreateDTO> getNcSerialCreateList() {
        return ncSerialCreateList;
    }

    public void setNcSerialCreateList(List<NcSerialCreateDTO> ncSerialCreateList) {
        this.ncSerialCreateList = ncSerialCreateList;
    }

    public List<NcSerialMaster> getNcSerialMasterList() {
        return ncSerialMasterList;
    }

    public void setNcSerialMasterList(List<NcSerialMaster> ncSerialMasterList) {
        this.ncSerialMasterList = ncSerialMasterList;
    }
}
