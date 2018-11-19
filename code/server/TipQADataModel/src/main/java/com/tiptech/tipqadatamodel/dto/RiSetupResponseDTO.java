// LINT_TAG 73BCA90CE43A0C124531B620B79A68357BA67ACE26934D9DE4C28D66102D5BFD
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiSetup;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RiSetupResponseDTO extends BaseDTO {

    private RiSetup riSetup;
    private List<RiSetupHistDTO> historyList;

    public RiSetupResponseDTO() {
    }

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }

    public List<RiSetupHistDTO> getHistoryList() {
        return historyList;
    }

    public void setHistoryList(List<RiSetupHistDTO> historyList) {
        this.historyList = historyList;
    }

}
