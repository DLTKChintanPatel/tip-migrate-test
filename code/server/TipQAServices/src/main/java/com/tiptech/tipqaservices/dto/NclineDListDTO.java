// LINT_TAG 6C0CB44AE0E8C64E1FE278C3904AD668676A28D5B04C8522BD33A4C54D15350E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NclineDListDTO extends NcBaseDTO{
    private List<NclineD> ncLineDList;
    private List<NclineCls> ncLineCls;
    private boolean overWriteTaskPlan = false;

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
    
}
