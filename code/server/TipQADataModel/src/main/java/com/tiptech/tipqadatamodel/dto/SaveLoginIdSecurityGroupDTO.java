// LINT_TAG 5BE442016A5B281B9FF30D64652398516652C92FE6A7954FFDF747C0F7C968A6
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class SaveLoginIdSecurityGroupDTO {
    private String whoModified;
    private Date dateModified;
    private long acIdSecgrpRelPk;

    public SaveLoginIdSecurityGroupDTO() {
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getAcIdSecgrpRelPk() {
        return acIdSecgrpRelPk;
    }

    public void setAcIdSecgrpRelPk(long acIdSecgrpRelPk) {
        this.acIdSecgrpRelPk = acIdSecgrpRelPk;
    }
    
}
