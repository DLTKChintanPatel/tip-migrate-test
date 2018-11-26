// LINT_TAG DF3E0A8DB8DC15AE7B2EC3E6B30D78BC7231AB88494CCE9C2E0ED180A4DFD828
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
