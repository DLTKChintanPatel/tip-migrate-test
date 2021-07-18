// LINT_TAG 598845F025211967F5B41A32BCA6010D1947632CF925BBA609BFE843704FF03F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SFEClockResponseDTO extends BaseDTO {

    private List<SfeClock> sfeClockList;    //NJP-TODO - Remove this once we start using sfeClockData in getClockedTime
    private List<SfeClockSubDTO> sfeClockData;

    public SFEClockResponseDTO () {
    }

    public List<SfeClock> getSfeClockList () {
        return sfeClockList;
    }

    public void setSfeClockList ( List<SfeClock> sfeClockList ) {
        this.sfeClockList = sfeClockList;
    }

    public List<SfeClockSubDTO> getSfeClockData() {
        return sfeClockData;
    }

    public void setSfeClockData(List<SfeClockSubDTO> sfeClockData) {
        this.sfeClockData = sfeClockData;
    }
}
