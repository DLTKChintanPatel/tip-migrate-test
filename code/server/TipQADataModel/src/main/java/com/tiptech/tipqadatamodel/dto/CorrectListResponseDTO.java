// LINT_TAG 68A38E47C7937DE76CD2AF5F51C64A7ADCF406F91F7CDE92C090146FA47458F2

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CorrectListResponseDTO extends BaseDTO{
    private List<Correct> caList;

    public List<Correct> getCaList() {
        return caList;
    }

    public void setCaList(List<Correct> caList) {
        this.caList = caList;
    }

    @Override
    public String toString() {
        return "CorrectListResponseDTO{" + "caList=" + caList + '}';
    }
    
    
}
