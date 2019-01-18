
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaHumanFactorCategory;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaHumanFactoryCategoryListResponseDTO extends BaseDTO{
    private List<CaHumanFactorCategory> caHumanFactoryCategoryList;

    public List<CaHumanFactorCategory> getCaHumanFactoryCategoryList() {
        return caHumanFactoryCategoryList;
    }

    public void setCaHumanFactoryCategoryList(List<CaHumanFactorCategory> caHumanFactoryCategoryList) {
        this.caHumanFactoryCategoryList = caHumanFactoryCategoryList;
    }

}
