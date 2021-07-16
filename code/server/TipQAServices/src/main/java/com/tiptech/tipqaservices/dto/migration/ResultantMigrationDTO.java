// LINT_TAG CF48FB27812DDDB3C7613E8DE8D6D6D9E0A6FDBF4CC26FC5EF5D997E70DA2E80
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;

import java.util.ArrayList;
import java.util.List;

public class ResultantMigrationDTO {
    private List<GNotificationTemplate> notificationTemplateList = new ArrayList<>();
    private List<GTaskCode> gTaskCodeList = new ArrayList<>();
    private List<GCauseCodes> gCauseCodesList = new ArrayList<>();
    private List<GComplaintCode> gComplaintCodeList = new ArrayList<>();
    private List<GCategory> gCategoryList = new ArrayList<>();
    private List<GCaCode> gCaCodeList = new ArrayList<>();
    private List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = new ArrayList<>();
    private List<NcTaskPlanTemplateLower> ncTaskPlanTemplateLowerList = new ArrayList<>();
    private List<GDefectLocation> gDefectLocationList = new ArrayList<>();
    private List<GApprGroups> apprGroupList = new ArrayList<>();
    private List<GApprGroupsToLoginRel> apprGroupsToLoginRelList = new ArrayList<>();
    private List<DmCategory> dmCategoryList = new ArrayList<>();
    private List<DmCatToAprovals> dmCatToApprovalsList = new ArrayList<>();
    private List<DmProcessReport> dmProcessReportList = new ArrayList<>();
    private List<GDefectCodes> defectCodesList = new ArrayList<>();
    private List<GClassCode> classCodeList = new ArrayList<>();

    public List<GNotificationTemplate> getNotificationTemplateList() {
        return notificationTemplateList;
    }

    public void setNotificationTemplateList(List<GNotificationTemplate> notificationTemplateList) {
        this.notificationTemplateList = notificationTemplateList;
    }

    public List<GTaskCode> getgTaskCodeList() {
        return gTaskCodeList;
    }

    public void setgTaskCodeList(List<GTaskCode> gTaskCodeList) {
        this.gTaskCodeList = gTaskCodeList;
    }

    public List<GCauseCodes> getgCauseCodesList() {
        return gCauseCodesList;
    }

    public void setgCauseCodesList(List<GCauseCodes> gCauseCodesList) {
        this.gCauseCodesList = gCauseCodesList;
    }

    public List<GComplaintCode> getgComplaintCodeList() {
        return gComplaintCodeList;
    }

    public void setgComplaintCodeList(List<GComplaintCode> gComplaintCodeList) {
        this.gComplaintCodeList = gComplaintCodeList;
    }

    public List<GCategory> getgCategoryList() {
        return gCategoryList;
    }

    public void setgCategoryList(List<GCategory> gCategoryList) {
        this.gCategoryList = gCategoryList;
    }

    public List<GCaCode> getgCaCodeList() {
        return gCaCodeList;
    }

    public void setgCaCodeList(List<GCaCode> gCaCodeList) {
        this.gCaCodeList = gCaCodeList;
    }

    public List<NcTaskPlanTemplateUpper> getNcTaskPlanTemplateUpperList() {
        return ncTaskPlanTemplateUpperList;
    }

    public void setNcTaskPlanTemplateUpperList(List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList) {
        this.ncTaskPlanTemplateUpperList = ncTaskPlanTemplateUpperList;
    }

    public List<NcTaskPlanTemplateLower> getNcTaskPlanTemplateLowerList() {
        return ncTaskPlanTemplateLowerList;
    }

    public void setNcTaskPlanTemplateLowerList(List<NcTaskPlanTemplateLower> ncTaskPlanTemplateLowerList) {
        this.ncTaskPlanTemplateLowerList = ncTaskPlanTemplateLowerList;
    }

    public List<GDefectLocation> getgDefectLocationList() {
        return gDefectLocationList;
    }

    public void setgDefectLocationList(List<GDefectLocation> gDefectLocationList) {
        this.gDefectLocationList = gDefectLocationList;
    }

    public List<GApprGroups> getApprGroupList() {
        return apprGroupList;
    }

    public void setApprGroupList(List<GApprGroups> apprGroupList) {
        this.apprGroupList = apprGroupList;
    }

    public List<GApprGroupsToLoginRel> getApprGroupsToLoginRelList() {
        return apprGroupsToLoginRelList;
    }

    public void setApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> apprGroupsToLoginRelList) {
        this.apprGroupsToLoginRelList = apprGroupsToLoginRelList;
    }

    public List<DmCategory> getDmCategoryList() {
        return dmCategoryList;
    }

    public void setDmCategoryList(List<DmCategory> dmCategoryList) {
        this.dmCategoryList = dmCategoryList;
    }

    public List<DmCatToAprovals> getDmCatToApprovalsList() {
        return dmCatToApprovalsList;
    }

    public void setDmCatToApprovalsList(List<DmCatToAprovals> dmCatToApprovalsList) {
        this.dmCatToApprovalsList = dmCatToApprovalsList;
    }

    public List<DmProcessReport> getDmProcessReportList() {
        return dmProcessReportList;
    }

    public void setDmProcessReportList(List<DmProcessReport> dmProcessReportList) {
        this.dmProcessReportList = dmProcessReportList;
    }

    public List<GDefectCodes> getDefectCodesList() {
        return defectCodesList;
    }

    public void setDefectCodesList(List<GDefectCodes> defectCodesList) {
        this.defectCodesList = defectCodesList;
    }

    public List<GClassCode> getClassCodeList() {
        return classCodeList;
    }

    public void setClassCodeList(List<GClassCode> classCodeList) {
        this.classCodeList = classCodeList;
    }
}
