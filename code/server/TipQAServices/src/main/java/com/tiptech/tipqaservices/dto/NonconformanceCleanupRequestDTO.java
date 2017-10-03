/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NonconformanceCleanupRequestDTO extends NcBaseDTO{
    private List<Ncline> ncLineList;
    private List<NclineC> ncLineCList;
    private List<NclineD> ncLineDList;
    private List<NclineCls> ncLineClsList;
    
    private boolean isNcCreating;
    private boolean isNcUpdating;
    private boolean isNcDeleting;
    private boolean isSerialized;
    private boolean isLotControlled;
    private Nonconform nonconformance;

    public List<Ncline> getNcLineList() {
        return ncLineList;
    }

    public void setNcLineList(List<Ncline> ncLineList) {
        this.ncLineList = ncLineList;
    }

    public List<NclineC> getNcLineCList() {
        return ncLineCList;
    }

    public void setNcLineCList(List<NclineC> ncLineCList) {
        this.ncLineCList = ncLineCList;
    }

    public List<NclineD> getNcLineDList() {
        return ncLineDList;
    }

    public void setNcLineDList(List<NclineD> ncLineDList) {
        this.ncLineDList = ncLineDList;
    }

    public List<NclineCls> getNcLineClsList() {
        return ncLineClsList;
    }

    public void setNcLineClsList(List<NclineCls> ncLineClsList) {
        this.ncLineClsList = ncLineClsList;
    }

    public boolean isIsNcCreating() {
        return isNcCreating;
    }

    public void setIsNcCreating(boolean isNcCreating) {
        this.isNcCreating = isNcCreating;
    }

    public boolean isIsNcUpdating() {
        return isNcUpdating;
    }

    public void setIsNcUpdating(boolean isNcUpdating) {
        this.isNcUpdating = isNcUpdating;
    }

    public boolean isIsNcDeleting() {
        return isNcDeleting;
    }

    public void setIsNcDeleting(boolean isNcDeleting) {
        this.isNcDeleting = isNcDeleting;
    }

    public boolean isIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(boolean isSerialized) {
        this.isSerialized = isSerialized;
    }

    public boolean isIsLotControlled() {
        return isLotControlled;
    }

    public void setIsLotControlled(boolean isLotControlled) {
        this.isLotControlled = isLotControlled;
    }

    public Nonconform getNonconformance() {
        return nonconformance;
    }

    public void setNonconformance(Nonconform nonconformance) {
        this.nonconformance = nonconformance;
    }
    
    
    
}
