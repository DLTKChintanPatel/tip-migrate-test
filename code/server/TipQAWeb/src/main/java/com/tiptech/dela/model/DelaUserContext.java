package com.tiptech.dela.model;

import java.io.Serializable;
import java.util.Map;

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
    private Map<String, Object> menuAccessMap;
    private String firstName;
    private String lastName;

    // Constructors

    public DelaUserContext() {
    }

    public DelaUserContext(String loginId, String businessUnit, String deptResp, Map<String, Object> menuAccessMap) {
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
        private Map<String, Object> menuAccessMap;
        private String firstName;
        private String lastName;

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

        public Builder menuAccessMap(Map<String, Object> menuAccessMap) {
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

        public DelaUserContext build() {
            DelaUserContext context = new DelaUserContext();
            context.loginId = this.loginId;
            context.businessUnit = this.businessUnit;
            context.deptResp = this.deptResp;
            context.menuAccessMap = this.menuAccessMap;
            context.firstName = this.firstName;
            context.lastName = this.lastName;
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

    public Map<String, Object> getMenuAccessMap() {
        return menuAccessMap;
    }

    public void setMenuAccessMap(Map<String, Object> menuAccessMap) {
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


    /**
     * Check if user has access to Dela based on menu permissions
     */
    public boolean hasDelaAccess() {
        // Access is granted when the menuAccessMap is populated by TIP's session context,
        // which only occurs when the user has the Dela menu permission assigned.
        return menuAccessMap != null && !menuAccessMap.isEmpty();
    }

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
