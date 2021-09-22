// LINT_TAG FAE4C21FCD6CED8A0DBF54633CB8E95240E5F4BCAA2E55CF4BE5029EABAAEDC2
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ActiveDirectoryAndDatabaseFieldMap {
    @JsonProperty("DatabaseField")
    public String databaseField;

    @JsonProperty("ActiveDirectoryField")
    public String activeDirectoryField;

    @Override
    public String toString() {
        return "activeDirDatabaseFieldMap{" + "databaseField=" + databaseField + ", activeDirectoryField=" + activeDirectoryField + '}';
    }

}
