// LINT_TAG 40226B8D1DDD6CEFD57969B48A7C235EEBA702A38250B2D340739A365C515C36
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SFEClockResponseDTO extends BaseDTO {

    private List<SfeClock> sfeClockList;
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
