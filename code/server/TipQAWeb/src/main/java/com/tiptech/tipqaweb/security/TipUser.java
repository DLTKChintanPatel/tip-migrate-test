package com.tiptech.tipqaweb.security;

import java.util.Collection;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;

public class TipUser extends User {
    
    private final String businessUnit;
    private final String remoteHost;

    public TipUser(String businessUnit, String remoteHost, String username, String password, Collection<? extends GrantedAuthority> authorities) {
        super(username, password, authorities);
        this.businessUnit = businessUnit;
        this.remoteHost = remoteHost;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getRemoteHost() {
        return remoteHost;
    }
    
}
