package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SFEClockResponseDTO extends BaseDTO {

    private List<SfeClock> sfeClockList;

    public SFEClockResponseDTO () {
    }

    public List<SfeClock> getSfeClockList () {
        return sfeClockList;
    }

    public void setSfeClockList ( List<SfeClock> sfeClockList ) {
        this.sfeClockList = sfeClockList;
    }

}
