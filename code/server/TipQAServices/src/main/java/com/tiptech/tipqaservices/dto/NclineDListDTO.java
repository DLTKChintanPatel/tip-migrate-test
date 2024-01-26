// LINT_TAG 3EA8837DBF4115FE3A962EDFC557C128A32E8CCFFCABBC72DAC2F77A817D3C19
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.dto.NcLineDDTO;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NclineDListDTO extends NcBaseDTO{
    private List<NclineD> ncLineDList;
    private List<NclineCls> ncLineCls;
    private boolean overWriteTaskPlan = false;
    private boolean fromInterface;

    private List<NcLineDDTO> viewLetterList;

    public boolean isOverWriteTaskPlan() {
        return overWriteTaskPlan;
    }

    public void setOverWriteTaskPlan(boolean overWriteTaskPlan) {
        this.overWriteTaskPlan = overWriteTaskPlan;
    }

    public List<NclineD> getNcLineDList() {
        return ncLineDList;
    }

    public void setNcLineDList(List<NclineD> ncLineDList) {
        this.ncLineDList = ncLineDList;
    }
    
    public List<NclineCls> getNcLineCls() {
        return ncLineCls;
    }

    public void setNcLineCls(List<NclineCls> ncLineCls) {
        this.ncLineCls = ncLineCls;
    }
    
    @Override
    public String toString() {
        return "NclineDListDTO{" + "ncLineDList=" + ncLineDList + '}';
    }

    public boolean isFromInterface() {
        return fromInterface;
    }

    public void setFromInterface(boolean fromInterface) {
        this.fromInterface = fromInterface;
    }

    public List<NcLineDDTO> getViewLetterList() {
        return viewLetterList;
    }

    public void setViewLetterList(List<NcLineDDTO> viewLetterList) {
        this.viewLetterList = viewLetterList;
    }
}
