package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.ApprGroupsOverviewDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelDTO;
import com.tiptech.tipqaservices.dto.migration.BaseUiLayoutMigrationDTO;

import java.util.List;

public class GApprGroupMigrationDTO extends BaseUiLayoutMigrationDTO {
    private GApprGroups approvalGroup;
    private List<GApprGroupsToLoginRel> amApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> caApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> chApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> dmApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> ncApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> tmApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> apqApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> rskApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> fmeApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> cmApprGroupsToLoginRelList;
    private List<GApprGroupsToLoginRel> sfeApprGroupsToLoginRelList;
    private List<ApprGroupsOverviewDTO> approvalGroupOverviewList;
    private List<ApprovalGroupSuppRelDTO> approvalGroupSuppRelList;

    public GApprGroups getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(GApprGroups approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public List<GApprGroupsToLoginRel> getAmApprGroupsToLoginRelList() {
        return amApprGroupsToLoginRelList;
    }

    public void setAmApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> amApprGroupsToLoginRelList) {
        this.amApprGroupsToLoginRelList = amApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getCaApprGroupsToLoginRelList() {
        return caApprGroupsToLoginRelList;
    }

    public void setCaApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> caApprGroupsToLoginRelList) {
        this.caApprGroupsToLoginRelList = caApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getChApprGroupsToLoginRelList() {
        return chApprGroupsToLoginRelList;
    }

    public void setChApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> chApprGroupsToLoginRelList) {
        this.chApprGroupsToLoginRelList = chApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getDmApprGroupsToLoginRelList() {
        return dmApprGroupsToLoginRelList;
    }

    public void setDmApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> dmApprGroupsToLoginRelList) {
        this.dmApprGroupsToLoginRelList = dmApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getNcApprGroupsToLoginRelList() {
        return ncApprGroupsToLoginRelList;
    }

    public void setNcApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> ncApprGroupsToLoginRelList) {
        this.ncApprGroupsToLoginRelList = ncApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getTmApprGroupsToLoginRelList() {
        return tmApprGroupsToLoginRelList;
    }

    public void setTmApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> tmApprGroupsToLoginRelList) {
        this.tmApprGroupsToLoginRelList = tmApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getApqApprGroupsToLoginRelList() {
        return apqApprGroupsToLoginRelList;
    }

    public void setApqApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> apqApprGroupsToLoginRelList) {
        this.apqApprGroupsToLoginRelList = apqApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getRskApprGroupsToLoginRelList() {
        return rskApprGroupsToLoginRelList;
    }

    public void setRskApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> rskApprGroupsToLoginRelList) {
        this.rskApprGroupsToLoginRelList = rskApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getFmeApprGroupsToLoginRelList() {
        return fmeApprGroupsToLoginRelList;
    }

    public void setFmeApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> fmeApprGroupsToLoginRelList) {
        this.fmeApprGroupsToLoginRelList = fmeApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getCmApprGroupsToLoginRelList() {
        return cmApprGroupsToLoginRelList;
    }

    public void setCmApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> cmApprGroupsToLoginRelList) {
        this.cmApprGroupsToLoginRelList = cmApprGroupsToLoginRelList;
    }

    public List<GApprGroupsToLoginRel> getSfeApprGroupsToLoginRelList() {
        return sfeApprGroupsToLoginRelList;
    }

    public void setSfeApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> sfeApprGroupsToLoginRelList) {
        this.sfeApprGroupsToLoginRelList = sfeApprGroupsToLoginRelList;
    }

    public List<ApprGroupsOverviewDTO> getApprovalGroupOverviewList() {
        return approvalGroupOverviewList;
    }

    public void setApprovalGroupOverviewList(List<ApprGroupsOverviewDTO> approvalGroupOverviewList) {
        this.approvalGroupOverviewList = approvalGroupOverviewList;
    }

    public List<ApprovalGroupSuppRelDTO> getApprovalGroupSuppRelList() {
        return approvalGroupSuppRelList;
    }

    public void setApprovalGroupSuppRelList(List<ApprovalGroupSuppRelDTO> approvalGroupSuppRelList) {
        this.approvalGroupSuppRelList = approvalGroupSuppRelList;
    }
}
