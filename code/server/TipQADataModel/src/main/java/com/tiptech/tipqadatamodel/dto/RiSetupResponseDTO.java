// LINT_TAG C2D8D08B4D9B43B8FD7BA9DAE41FFDC7DAC8C3E19941E2258700F2F32774F055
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
