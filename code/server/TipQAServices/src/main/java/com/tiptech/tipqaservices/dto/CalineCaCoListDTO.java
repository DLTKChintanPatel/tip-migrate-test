// LINT_TAG 4EDA159E13B392AB4AD66E712E156C7F2114B2A89518BCFC56AB978256620B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CalineCaCoListDTO extends CaBaseDTO {

    private List<CalineCaCo> calineCaCoList;

    public List<CalineCaCo> getCalineCaCoList() {
        return calineCaCoList;
    }

    public void setCalineCaCoList(List<CalineCaCo> calineCaCoList) {
        this.calineCaCoList = calineCaCoList;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Line CA CO List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "CalineCaCoListDTO{" + "calineCaCoList=" + calineCaCoList + '}';
    }

}
