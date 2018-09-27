// LINT_TAG 998EA67EA0E0F14B26CB2400B2D4B9D81F1A8BE92D207DA6D9C917E02BF1EF9D

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAgeHours;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DayOfWeekDataResponseDTO  extends BaseDTO{
    List<GAgeHours> dayOfWeekList;

    public List<GAgeHours> getDayOfWeekList() {
        return dayOfWeekList;
    }

    public void setDayOfWeekList(List<GAgeHours> dayOfWeekList) {
        this.dayOfWeekList = dayOfWeekList;
    }
    
}
