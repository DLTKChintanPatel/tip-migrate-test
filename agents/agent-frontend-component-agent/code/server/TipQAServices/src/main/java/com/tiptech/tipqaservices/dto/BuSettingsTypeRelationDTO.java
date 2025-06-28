// LINT_TAG C430C7C78DCA00ADB788CC797D78132BCCCADF1BA1F5DE0F51846B5C7C7E0A6C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;

import java.util.List;


public class BuSettingsTypeRelationDTO {

    private List<GApprGroups> gApprGroups;
    private List<DmCategory> dmCategories;
    private List<DmCatToAprovals> dmCatToAprovals;
    private List<GApprGroupsToLoginRel> groupsToLoginRels;
    private List<DmProcessReport> dmProcessReports;
    private List<GNotificationTemplate> gNotificationTemplates;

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

    public List<DmCatToAprovals> getDmCatToAprovals() {
        return dmCatToAprovals;
    }

    public void setDmCatToAprovals(List<DmCatToAprovals> dmCatToAprovals) {
        this.dmCatToAprovals = dmCatToAprovals;
    }

    public List<GApprGroupsToLoginRel> getGroupsToLoginRels() {
        return groupsToLoginRels;
    }

    public void setGroupsToLoginRels(List<GApprGroupsToLoginRel> groupsToLoginRels) {
        this.groupsToLoginRels = groupsToLoginRels;
    }

    public List<DmProcessReport> getDmProcessReports() {
        return dmProcessReports;
    }

    public void setDmProcessReports(List<DmProcessReport> dmProcessReports) {
        this.dmProcessReports = dmProcessReports;
    }

    public List<GNotificationTemplate> getgNotificationTemplates() {
        return gNotificationTemplates;
    }

    public void setgNotificationTemplates(List<GNotificationTemplate> gNotificationTemplates) {
        this.gNotificationTemplates = gNotificationTemplates;
    }
}
