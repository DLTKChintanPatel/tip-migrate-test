package com.tiptech.tipqaweb.security;

import java.util.Collection;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;

public class TipUser extends User {
    
    private final String businessUnit;
    private final String remoteHost;
    private final boolean isRestrictSupplier;
    private final String moduleId;

    public TipUser(String businessUnit, String remoteHost, String username, String password, boolean isRestrictSupplier, String moduleId, Collection<? extends GrantedAuthority> authorities) {
        super(username, password, authorities);
        this.businessUnit = businessUnit;
        this.remoteHost = remoteHost;
        this.isRestrictSupplier = isRestrictSupplier;
        this.moduleId = moduleId;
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
    
}
