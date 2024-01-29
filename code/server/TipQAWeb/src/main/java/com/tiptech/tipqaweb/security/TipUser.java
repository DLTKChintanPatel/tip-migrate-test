// LINT_TAG C5B0AEAC44F6D7FF81F14E9B9AA0B8B67A3A756487D383CC4DF86E5C360D5490
package com.tiptech.tipqaweb.security;

import java.util.Collection;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;

public class TipUser extends User {
    
    private final String businessUnit;
    private final String remoteHost;
    private final boolean isRestrictSupplier;
    private final String moduleId;
    private final String sessionId;

    public TipUser(String businessUnit, String remoteHost, String username, String password, Boolean isRestrictSupplier, String moduleId, String sessionId, Collection<? extends GrantedAuthority> authorities) {
        super(username, password, authorities);
        this.businessUnit = businessUnit;
        this.remoteHost = remoteHost;
        this.isRestrictSupplier = ((isRestrictSupplier != null) ? isRestrictSupplier : false);
        this.moduleId = moduleId;
        this.sessionId = sessionId;
    }
    public TipUser(String businessUnit, String remoteHost, String username, String password, boolean isRestrictSupplier, String moduleId, String sessionId, Collection<? extends GrantedAuthority> authorities) {
        super(username, password, authorities);
        this.businessUnit = businessUnit;
        this.remoteHost = remoteHost;
        this.isRestrictSupplier = isRestrictSupplier;
        this.moduleId = moduleId;
        this.sessionId = sessionId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getRemoteHost() {
        return remoteHost;
    }

    public boolean isIsRestrictSupplier() {
        return isRestrictSupplier;
    }

    public String getModuleId() {
        return moduleId;
    }

    public String getSessionId() {
        return sessionId;
    }
}
