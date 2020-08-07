// LINT_TAG BE5A1131123B413F7BA2EEB837A2C849F9A3F4A44F8FA96670BA5EFAA27D620E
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
