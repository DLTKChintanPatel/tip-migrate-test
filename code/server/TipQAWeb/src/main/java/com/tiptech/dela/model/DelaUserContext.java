package com.tiptech.dela.model;

import java.io.Serializable;
import java.util.List;
import java.util.Map;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

/**
 * DelaUserContext - Encapsulates TIP user permissions and context
 *
 * This class bridges TIP's security model with Dela's permission-aware search.
 * It captures the user's business unit, department, and access permissions
 * from the TIP UserInfo service.
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaUserContext implements Serializable {

    private static final long serialVersionUID = 1L;

    private String loginId;
    private String businessUnit;
    private String deptResp;  // TIP uses deptResp, not deptNumber
    private Map<String, MenuItemDTO> menuAccessMap;
    private String firstName;
    private String lastName;
    // JMW-0001.08/0001.09: MBU/CBU cross-BU allowed list (populated from BusinessUnitService.getListOfCBUAndMBU())
    // Contains >1 entry only when user is MBU with allowQueryLbuCodeMaint="T"
    private List<String> allowedBusinessUnits;
    // Bug 2630314 Failed No 1: explicit value of consolidatedSecurityGroup.allowQueryLbuCodeMaint.
    // Defensive: if 'F', BU filter collapses allowedBusinessUnits to the current BU regardless
    // of what getListOfCBUAndMBU() returned, so stale or over-expanded chunks cannot leak across BUs.
    private boolean allowLocalBuQueryFromMbu;
    // JMW-0001.05/0001.06/0001.07: Project number access control fields
    // activateProjAccs: GBusinessUnit.activateProjAccs — "T" means project filtering is active for this BU
    // projectAccessType: AcIdsBum.projectAccess — "A"=allow listed, "D"=deny listed, blank=no restriction
    // allowedProjects: list of project codes from G_PROJECT_ID_REL for this user+BU
    // inclNullProjects: GBusinessUnit.inclNullProjects — "T" means docs with no project pass the filter
    private boolean activateProjAccs;
    private String projectAccessType;
    private List<String> allowedProjects;
    private boolean inclNullProjects;
    // JMW-0003: all security groups for this user — DM Type SG Relations filtering (Rule 6)
    // UserInfo.getSecurityGroups() returns List<String>; a user can have multiple SGs via AC_ID_SECGRP_REL
    private List<String> securityGroups;
    // JMW-0004: program code access control fields
    private boolean programCodeControlEnabled;  // GBusinessUnitExt.activateAcByProgCode = 'T'
    private String programCodeAccessType;        // 'A' = Allow-only, 'D' = Deny
    private List<String> programCodeList;        // allow or deny list of program codes for this user+BU

    // Constructors

    public DelaUserContext() {
    }

    public DelaUserContext(String loginId, String businessUnit, String deptResp, Map<String, MenuItemDTO> menuAccessMap) {
        this.loginId = loginId;
        this.businessUnit = businessUnit;
        this.deptResp = deptResp;
        this.menuAccessMap = menuAccessMap;
    }

    // Builder pattern

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String loginId;
        private String businessUnit;
        private String deptResp;  // TIP uses deptResp
        private Map<String, MenuItemDTO> menuAccessMap;
        private String firstName;
        private String lastName;
        private List<String> allowedBusinessUnits;
        private boolean allowLocalBuQueryFromMbu;
        private boolean activateProjAccs;
        private String projectAccessType;
        private List<String> allowedProjects;
        private boolean inclNullProjects;
        private List<String> securityGroups;
        private boolean programCodeControlEnabled;
        private String programCodeAccessType;
        private List<String> programCodeList;

        public Builder loginId(String loginId) {
            this.loginId = loginId;
            return this;
        }

        public Builder businessUnit(String businessUnit) {
            this.businessUnit = businessUnit;
            return this;
        }

        public Builder deptResp(String deptResp) {
            this.deptResp = deptResp;
            return this;
        }

        public Builder menuAccessMap(Map<String, MenuItemDTO> menuAccessMap) {
            this.menuAccessMap = menuAccessMap;
            return this;
        }

        public Builder firstName(String firstName) {
            this.firstName = firstName;
            return this;
        }

        public Builder lastName(String lastName) {
            this.lastName = lastName;
            return this;
        }

        public Builder allowedBusinessUnits(List<String> allowedBusinessUnits) {
            this.allowedBusinessUnits = allowedBusinessUnits;
            return this;
        }

        public Builder allowLocalBuQueryFromMbu(boolean allowLocalBuQueryFromMbu) {
            this.allowLocalBuQueryFromMbu = allowLocalBuQueryFromMbu;
            return this;
        }

        public Builder activateProjAccs(boolean activateProjAccs) {
            this.activateProjAccs = activateProjAccs;
            return this;
        }

        public Builder projectAccessType(String projectAccessType) {
            this.projectAccessType = projectAccessType;
            return this;
        }

        public Builder allowedProjects(List<String> allowedProjects) {
            this.allowedProjects = allowedProjects;
            return this;
        }

        public Builder inclNullProjects(boolean inclNullProjects) {
            this.inclNullProjects = inclNullProjects;
            return this;
        }

        public Builder securityGroups(List<String> securityGroups) {
            this.securityGroups = securityGroups;
            return this;
        }

        public Builder programCodeControlEnabled(boolean programCodeControlEnabled) {
            this.programCodeControlEnabled = programCodeControlEnabled;
            return this;
        }

        public Builder programCodeAccessType(String programCodeAccessType) {
            this.programCodeAccessType = programCodeAccessType;
            return this;
        }

        public Builder programCodeList(List<String> programCodeList) {
            this.programCodeList = programCodeList;
            return this;
        }

        public DelaUserContext build() {
            DelaUserContext context = new DelaUserContext();
            context.loginId = this.loginId;
            context.businessUnit = this.businessUnit;
            context.deptResp = this.deptResp;
            context.menuAccessMap = this.menuAccessMap;
            context.firstName = this.firstName;
            context.lastName = this.lastName;
            context.allowedBusinessUnits = this.allowedBusinessUnits;
            context.allowLocalBuQueryFromMbu = this.allowLocalBuQueryFromMbu;
            context.activateProjAccs = this.activateProjAccs;
            context.projectAccessType = this.projectAccessType;
            context.allowedProjects = this.allowedProjects;
            context.inclNullProjects = this.inclNullProjects;
            context.securityGroups = this.securityGroups;
            context.programCodeControlEnabled = this.programCodeControlEnabled;
            context.programCodeAccessType = this.programCodeAccessType;
            context.programCodeList = this.programCodeList;
            return context;
        }
    }

    // Getters and Setters

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDeptResp() {
        return deptResp;
    }

    public void setDeptResp(String deptResp) {
        this.deptResp = deptResp;
    }

    public Map<String, MenuItemDTO> getMenuAccessMap() {
        return menuAccessMap;
    }

    public void setMenuAccessMap(Map<String, MenuItemDTO> menuAccessMap) {
        this.menuAccessMap = menuAccessMap;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public List<String> getAllowedBusinessUnits() {
        return allowedBusinessUnits;
    }

    public void setAllowedBusinessUnits(List<String> allowedBusinessUnits) {
        this.allowedBusinessUnits = allowedBusinessUnits;
    }

    public boolean isAllowLocalBuQueryFromMbu() { return allowLocalBuQueryFromMbu; }
    public void setAllowLocalBuQueryFromMbu(boolean allowLocalBuQueryFromMbu) { this.allowLocalBuQueryFromMbu = allowLocalBuQueryFromMbu; }

    public boolean isActivateProjAccs() { return activateProjAccs; }
    public void setActivateProjAccs(boolean activateProjAccs) { this.activateProjAccs = activateProjAccs; }

    public String getProjectAccessType() { return projectAccessType; }
    public void setProjectAccessType(String projectAccessType) { this.projectAccessType = projectAccessType; }

    public List<String> getAllowedProjects() { return allowedProjects; }
    public void setAllowedProjects(List<String> allowedProjects) { this.allowedProjects = allowedProjects; }

    public boolean isInclNullProjects() { return inclNullProjects; }
    public void setInclNullProjects(boolean inclNullProjects) { this.inclNullProjects = inclNullProjects; }

    public List<String> getSecurityGroups() { return securityGroups; }
    public void setSecurityGroups(List<String> securityGroups) { this.securityGroups = securityGroups; }

    public boolean isProgramCodeControlEnabled() { return programCodeControlEnabled; }
    public void setProgramCodeControlEnabled(boolean programCodeControlEnabled) { this.programCodeControlEnabled = programCodeControlEnabled; }

    public String getProgramCodeAccessType() { return programCodeAccessType; }
    public void setProgramCodeAccessType(String programCodeAccessType) { this.programCodeAccessType = programCodeAccessType; }

    public List<String> getProgramCodeList() { return programCodeList; }
    public void setProgramCodeList(List<String> programCodeList) { this.programCodeList = programCodeList; }

    @Override
    public String toString() {
        return "DelaUserContext{" +
                "loginId='" + loginId + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", deptResp='" + deptResp + '\'' +
                ", firstName='" + firstName + '\'' +
                ", lastName='" + lastName + '\'' +
                '}';
    }
}
