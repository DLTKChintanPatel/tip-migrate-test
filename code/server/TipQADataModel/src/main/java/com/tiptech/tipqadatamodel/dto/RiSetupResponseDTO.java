// LINT_TAG CF34375BF0850D02D99DC4149E9E6EB6FD25E7C9A83B1AD0592F27DD68F1D9C7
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
