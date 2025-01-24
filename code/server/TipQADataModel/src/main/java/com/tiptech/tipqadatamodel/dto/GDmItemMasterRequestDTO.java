// LINT_TAG 805D3D822D50638E5296320349F4C97941866428FDDDD50142BD094F7DD50028
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class GDmItemMasterRequestDTO extends BaseDTO {
    private long dmsn;
    private String businessUnit;
    private List<GDmItemMasterRel> dmItemMasterRelList;
    private boolean warningsAccepted;
    private boolean deletingAssociatedPN;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<GDmItemMasterRel> getDmItemMasterRelList() {
        return dmItemMasterRelList;
    }

    public void setDmItemMasterRelList(List<GDmItemMasterRel> dmItemMasterRelList) {
        this.dmItemMasterRelList = dmItemMasterRelList;
    }

    public boolean getWarningsAccepted() {
        return warningsAccepted;
    }

    public void setWarningsAccepted(boolean warningsAccepted) {
        this.warningsAccepted = warningsAccepted;
    }

    public boolean isDeletingAssociatedPN() {
        return deletingAssociatedPN;
    }

    public void setDeletingAssociatedPN(boolean deletingAssociatedPN) {
        this.deletingAssociatedPN = deletingAssociatedPN;
    }
}
