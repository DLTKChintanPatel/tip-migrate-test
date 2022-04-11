// LINT_TAG 6D17BC597832B6B79920977324BF4747F760DD53C0478879AA27D58355C68CCE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.domain.NclineC;
import java.util.List;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class NclineListDTO extends NcBaseDTO {

    private List<Ncline> ncLineList;
    private List<NcSerialCreateDTO> serialCreate;
    private List<NclineC> ncLineC;
    private boolean fromInterface;
    private boolean overWriteTaskPlan = false;
    public boolean isOverWriteTaskPlan() {
        return overWriteTaskPlan;
    }

    public void setOverWriteTaskPlan(boolean overWriteTaskPlan) {
        this.overWriteTaskPlan = overWriteTaskPlan;
    }
    public List<Ncline> getNcLineList() {
        return ncLineList;
    }

    public void setNcLineList(List<Ncline> ncLineList) {
        this.ncLineList = ncLineList;
    }

    public List<NcSerialCreateDTO> getSerialCreate() {
        return serialCreate;
    }

    public void setSerialCreate(List<NcSerialCreateDTO> serialCreate) {
        this.serialCreate = serialCreate;
    }

    public List<NclineC> getNcLineC() {
        return ncLineC;
    }

    public void setNcLineC(List<NclineC> ncLineC) {
        this.ncLineC = ncLineC;
    }

    public boolean isFromInterface() {
        return fromInterface;
    }

    public void setFromInterface(boolean fromInterface) {
        this.fromInterface = fromInterface;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNcsn() == 0 || isNull(this.getNcsn()) || this.getNcLineList() == null) {
            String message = "NC Line List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNcsn : " + getNcsn()
                    + ":\nNc Line List : " + getNcLineList();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
