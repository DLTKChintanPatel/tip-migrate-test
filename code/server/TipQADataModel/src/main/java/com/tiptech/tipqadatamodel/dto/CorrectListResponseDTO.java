// LINT_TAG 5491FB4EE17A08DECDF71DD0DCC047C6788CBBF00E3E05B26392F2D2E1C05F9B

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CorrectListResponseDTO extends BaseDTO{
    private List<Correct> caList;
    private List<CaTaskPlanDTO> caTaskPlans;

    public List<Correct> getCaList() {
        return caList;
    }

    public void setCaList(List<Correct> caList) {
        this.caList = caList;
    }

    public List<CaTaskPlanDTO> getCaTaskPlans() {
        return caTaskPlans;
    }

    public void setCaTaskPlans(List<CaTaskPlanDTO> caTaskPlans) {
        this.caTaskPlans = caTaskPlans;
    }

    @Override
    public String toString() {
        return "CorrectListResponseDTO{" +
                "caList=" + caList +
                ", caTaskPlans=" + caTaskPlans +
                '}';
    }
}
