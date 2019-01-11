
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
    
}
