// LINT_TAG 35F56816D1617A0A367F3B778696A059236501932A807E8C0C5059629EF041A5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiPriorityByInspDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RiPriorityByInspListResponseDTO extends BaseDTO {

    private List<RiPriorityByInspDTO> riPriorityByInspList;

    public List<RiPriorityByInspDTO> getRiPriorityByInspList() {
        return riPriorityByInspList;
    }

    public void setRiPriorityByInspList(List<RiPriorityByInspDTO> riPriorityByInspList) {
        this.riPriorityByInspList = riPriorityByInspList;
    }
}
