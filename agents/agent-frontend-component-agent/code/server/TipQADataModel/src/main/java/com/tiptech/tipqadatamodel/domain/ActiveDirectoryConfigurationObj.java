// LINT_TAG CE1E1D5BBCE7FF209A3D40A2557FEF3D086F67D7D26B438A736D30C77D7213BF
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ActiveDirectoryConfigurationObj {
    @JsonProperty("ActiveDirectoryHostUrl")
    public String activeDirectoryHostUrl;

    @JsonProperty("ActiveDirectoryUserContext")
    public String activeDirectoryUserContext;

    @JsonProperty("ActiveDirectoryUserDn")
    public String activeDirectoryUserDn;

    @JsonProperty("ActiveDirectoryUserPassword")
    public String activeDirectoryUserPassword;

    @JsonProperty("ActiveDirectoryUserSchemaDn")
    public String activeDirectoryUserSchemaDn;
}
