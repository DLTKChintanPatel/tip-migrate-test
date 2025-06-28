// LINT_TAG 20388462C2795AD13016FDF9346764CAD3C4163F66CB926A8D8A0F57EA92E807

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
