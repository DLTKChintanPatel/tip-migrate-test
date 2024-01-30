// LINT_TAG CC650486C2117F10F66458A21E7AFD2EC35CCAC36C639E253EE5106FBC08445
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.QSavedQueryAcIdRel;

public class QSavedQueryAcIdRelDTO extends QSavedQueryAcIdRel {
    private String firstName;
    private String lastName;

    public QSavedQueryAcIdRelDTO(Object[] item) {
        int index = 0;
        this.setLoginid((String) item[index++]);
        this.firstName = (String) item[index++];
        this.lastName = (String) item[index++];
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
}
