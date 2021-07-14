// LINT_TAG C430C7C78DCA00ADB788CC797D78132BCCCADF1BA1F5DE0F51846B5C7C7E0A6C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import java.util.List;


public class BuSettingsTypeRelationDTO {

    List<GApprGroups> gApprGroups;
    List<DmCategory> dmCategories;

    public List<GApprGroups> getgApprGroups() {
        return gApprGroups;
    }

    public void setgApprGroups(List<GApprGroups> gApprGroups) {
        this.gApprGroups = gApprGroups;
    }

    public List<DmCategory> getDmCategories() {
        return dmCategories;
    }

    public void setDmCategories(List<DmCategory> dmCategories) {
        this.dmCategories = dmCategories;
    }
}
