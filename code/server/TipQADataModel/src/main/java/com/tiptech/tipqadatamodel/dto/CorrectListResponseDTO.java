// LINT_TAG B721CB1789F287EF4E2270E575C5C40381D0FA4BA1AF4D80B83199DE8FF33FA6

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
